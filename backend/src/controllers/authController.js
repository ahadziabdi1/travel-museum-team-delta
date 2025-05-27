import User from '/src/models/users.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import errorHandler from '/src/utils/errorHandler.js';
import { NotFoundError, ForbiddenError } from '/src/utils/errors.js';
import config from '/src/config/config.js';
import logger from '/src/services/loggerService.js';
import notificationService from '../services/notificationsService.js';


const login = async (req, res) => {
  const { email, password, rememberMe } = req.body;
  logger.warn(`Login attempt for email: ${email}`);

  const user = await User.findOne({ where: { email } });

  if (!user) {
    logger.error(`Login failed - user not found for email: ${email}`);
    throw new NotFoundError('Invalid email');
  }


  if (user.is_blocked) {
    logger.warn(`Blocked login attempt for user: ${email}`);
    throw new ForbiddenError('Your account has been blocked. Please contact support.');
  }


  const isPasswordValid = await bcrypt.compare(password, user.pass_hash);

  if (!isPasswordValid) {
    user.failed_attempts += 1;

    if (user.failed_attempts >= 3) {
      user.is_blocked = true;

      await notificationService.createNotification({
        sender_id: user.user_id,
        receiver_id: user.user_id,
        name: user.name,
        email: user.email,
        title: 'User Blocked After Multiple Failed Login Attempts',
        message: `The user ${email} has been blocked due to 3 failed login attempts.`,
      });


      logger.error(`User ${email} has been blocked due to too many failed attempts`);
    } else {
      logger.warn(`Login failed for ${email}. Wrong attempt: ${user.failed_attempts}`);
    }

    await user.save();
    if (user.failed_attempts >= 3) {
      throw new ForbiddenError('Your account has been blocked due to too many failed login attempts.');
    } else {
      throw new NotFoundError('Invalid credentials');
    }

  }

  if (user.failed_attempts !== 0) {
    user.failed_attempts = 0;
    await user.save();
  }

  const tokenExpirySeconds = rememberMe ? 5 * 24 * 60 * 60 : 24 * 60 * 60;

  const token = jwt.sign(
    {
      id: user.user_id,
      name: user.name,
      role: user.role,
      email: user.email,
      museum_id: user.museum_id,
      is_verified: user.is_verified,
    },
    config.jwtSecret,
    {
      expiresIn: tokenExpirySeconds,
      algorithm: 'HS512',
    }
  );

  res.cookie('token', token, {
    httpOnly: true,
    maxAge: tokenExpirySeconds * 1000,
  });

  res.status(200).json({
    data: {
      id: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
      museum_id: user.museum_id,
      token,
      is_verified: user.is_verified,
    },
  });
};

const logout = async (req, res) => {
  logger.warn('Logout request received');
  res.clearCookie('token');
  logger.info('User logged out successfully');
  res.status(200).json({ data: { message: 'Logged out successfully' } });
};

export default {
  login: errorHandler(login),
  logout: errorHandler(logout),
};