import { Op } from 'sequelize';
import { User } from '../models/index.js';
import logger from './loggerService.js';

const userService = {
  /** Fetch one user by PK */
  async getUserById(id) {
    return User.findByPk(id, {
      attributes: [
        'user_id', 'name', 'email', 'role',
        'profilePic_url', 'museum_id',
        'is_verified', 'is_blocked',
        'activity', 'failed_attempts', 'updatedAt'
      ]
    });
  },

  /** Create a new user (visitor or curator) */
  async createUser(data) {
    logger.info(`Attempting to create user with email: ${data.email}`);
    const exists = await User.findOne({
      where: { [Op.or]: [{ email: data.email }] }
    });
    if (exists) {
      logger.warn(`User creation failed: email already exists (${data.email})`);
      throw new Error('A user with that email or name already exists');
    }
    if (data.museum_id && data.role !== 'curator') {
      logger.warn(`Invalid museum_id for non-curator user: ${data.email}`);
      throw new Error('museum_id can only be set for users with role curator');
    }
    const newUser = await User.create(data);
    logger.info(`User created successfully with ID: ${newUser.user_id}`);
    return newUser;
  },

  /** Paginated & filtered list of users */
  async getUsersPaginated(page = 1, limit = 10, filters = {}) {
    logger.info(`Fetching paginated users - Page: ${page}, Limit: ${limit}`);
    const offset = (page - 1) * limit;
    const where = {};

    if (filters.search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${filters.search}%` } },
        { email: { [Op.iLike]: `%${filters.search}%` } }
      ];
    }

    if (filters.role && filters.role !== 'all') where.role = filters.role;
    if (filters.is_verified && filters.is_verified !== 'all')
      where.is_verified = filters.is_verified === 'true';
    if (filters.is_blocked && filters.is_blocked !== 'all')
      where.is_blocked = filters.is_blocked === 'true';
    if (filters.museum_id && filters.museum_id !== 'all')
      where.museum_id = parseInt(filters.museum_id, 10);

    if (filters.activity && filters.activity !== '') {
      const now = new Date();
      let threshold = null;

      if (filters.activity === "older") {
        where.updatedAt = { [Op.lt]: new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000) };
      } else if (filters.activity.endsWith("d")) {
        const days = parseInt(filters.activity.replace("d", ""), 10);
        threshold = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
        where.updatedAt = { [Op.gte]: threshold };
      }
    }

    const { count, rows } = await User.findAndCountAll({
      where,
      attributes: [
        'user_id', 'name', 'email', 'role',
        'profilePic_url', 'museum_id',
        'is_verified', 'is_blocked',
        'activity', 'failed_attempts', 'updatedAt'
      ],
      order: [['createdAt', 'DESC']],
      limit,
      offset
    });
    logger.info(`Fetched ${rows.length} users`);
    return { total: count, users: rows };
  },


  /** Update an existing user */
  async updateUser(id, data) {
    logger.info(`Updating user ID: ${id}`);
    const user = await User.findByPk(id);
    if (!user) {
      logger.warn(`User not found for update: ID ${id}`);
      return null;
    }

    if (data.email || data.name) {
      const conflict = await User.findOne({
        where: {
          [Op.or]: [
            data.email ? { email: data.email } : null,
            data.name ? { name: data.name } : null
          ].filter(Boolean),
          user_id: { [Op.ne]: id }
        }
      });
      if (conflict) {
        logger.warn(`Conflict in update: email or name already exists`);
        throw new Error('A user with that email or name already exists');
      }
    }

    const roleToCheck = data.role ?? user.role;
    if (data.museum_id && roleToCheck !== 'curator') {
      logger.warn(`Invalid museum_id set for user ID: ${id}`);
      throw new Error('museum_id can only be set for users with role curator');
    }

    await user.update(data);
    logger.info(`User ID ${id} updated successfully`);
    return user;
  },

  /** Delete a user by ID */
  async deleteUser(id) {
    logger.warn(`Deleting user ID: ${id}`);
    return User.destroy({ where: { user_id: id } });
  },

  /** Toggle block/unblock a user */

  async toggleBlock(id) {
    logger.info(`Toggling block status for user ID: ${id}`);
    const user = await User.findByPk(id);
    if (!user) {
      logger.warn(`User not found for block toggle: ID ${id}`);
      return null;
    }

    user.is_blocked = !user.is_blocked;

    if (!user.is_blocked) {
      user.failed_attempts = 0; // Reset failed attempts on unblocking
      logger.info(`User ID ${id} unblocked – failed_attempts reset to 0`);
    }

    await user.save();
    logger.info(`User ID ${id} block status set to: ${user.is_blocked}`);
    return user;
  },


  /** Set verification token and expiry for a user */
  async setVerificationToken(userId, token, expiry) {
    logger.info(`Setting verification token for user ID: ${userId}`);
    const user = await User.findByPk(userId);
    if (!user) {
      logger.warn(`User not found for setting token: ID ${userId}`);
      return null;
    }
    user.verificationToken = token;
    user.verificationTokenExpiry = expiry;
    await user.save();
    return user;
  },

  /** Verify user by token */
  async verifyUserByToken(token) {
    logger.info(`Verifying user with token`);
    const user = await User.findOne({
      where: {
        verificationToken: token,
        verificationTokenExpiry: { [Op.gt]: new Date() }
      }
    });

    if (!user) {
      logger.warn(`Verification failed: invalid or expired token`);
      return null;
    }

    user.is_verified = true;
    user.verificationToken = null;
    user.verificationTokenExpiry = null;
    await user.save();
    logger.info(`User ID ${user.user_id} verified successfully`);
    return user;
  },

  async markUserVerified(userId) {
    logger.info(`Manually marking user ID ${userId} as verified`);
    return User.update(
      { is_verified: true, verificationToken: null, verificationTokenExpiry: null },
      { where: { user_id: userId } }
    );
  },

  async getUserByEmail(email) {
    logger.info(`Fetching user by email: ${email}`);
    return User.findOne({ where: { email } });
  },

  async updatePassword(userId, plainPassword) {
    logger.info(`Updating password for user ID: ${userId}`);
    const { pass_hash, pass_salt } = await hashPassword(plainPassword);
    return User.update(
      { pass_hash, pass_salt },
      { where: { user_id: userId } }
    );
  },

};

export default userService;