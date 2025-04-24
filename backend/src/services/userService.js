import { Op } from 'sequelize';
import { User } from '../models/index.js';

const userService = {
    async getAllUsers() {
        return await User.findAll({
            attributes: [
                'user_id',
                'name',
                'email',
                'role',
                'profilePic_url',
                'museum_id',
                'is_verified',
                'is_blocked',
                'activity',
                'failed_attempts',
                'updatedAt'
            ]
        });
    },

    async getUserById(id) {
        return await User.findByPk(id, {
            attributes: [
                'user_id',
                'name',
                'email',
                'role',
                'profilePic_url',
                'museum_id',
                'is_verified',
                'is_blocked',
                'activity',
                'failed_attempts',
                'updatedAt'
            ]
        });
    },

    async getUsersPaginated(page = 1, limit = 10, filters = {}) {
        const offset = (page - 1) * limit;
        const where = {};

        // Search (name or email)
        if (filters.search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${filters.search}%` } },
                { email: { [Op.iLike]: `%${filters.search}%` } },
            ];
        }

        // Role filter
        if (filters.role && filters.role !== "all") {
            where.role = filters.role;
        }

        // is_verified
        if (filters.is_verified && filters.is_verified !== "all") {
            where.is_verified = filters.is_verified === "true";
        }

        // is_blocked
        if (filters.is_blocked && filters.is_blocked !== "all") {
            where.is_blocked = filters.is_blocked === "true";
        }

        // museum_id
        if (filters.museum_id && filters.museum_id !== "all") {
            where.museum_id = parseInt(filters.museum_id);
        }

        const { count, rows } = await User.findAndCountAll({
            where,
            attributes: [
                'user_id',
                'name',
                'email',
                'role',
                'profilePic_url',
                'museum_id',
                'is_verified',
                'is_blocked',
                'activity',
                'failed_attempts',
                'updatedAt'
            ],
            order: [['createdAt', 'DESC']],
            limit,
            offset,
        });

        return { total: count, users: rows };
    },


    async createUser(data) {
        const exists = await User.findOne({
            where: {
                [Op.or]: [
                    { email: data.email },
                    { name: data.name }
                ]
            }
        });
        if (exists) {
            throw new Error('A user with that email or name already exists');
        }

        if (data.museum_id && data.role !== 'curator') {
            throw new Error('museum_id can only be set for users with role curator');
        }

        return await User.create(data);
    },

    async updateUser(id, data) {
        const user = await User.findByPk(id);
        if (!user) return null;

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
                throw new Error('A user with that email or name already exists');
            }
        }

        const roleToCheck = data.role ?? user.role;
        if (data.museum_id && roleToCheck !== 'curator') {
            throw new Error('museum_id can only be set for users with role curator');
        }

        await user.update(data);
        return user;
    },

    async deleteUser(id) {
        return await User.destroy({ where: { user_id: id } });
    },

    async toggleBlock(id) {
        const user = await User.findByPk(id);
        if (!user) return null;

        user.is_blocked = !user.is_blocked;
        await user.save();
        return user;
    }



};

export default userService;
