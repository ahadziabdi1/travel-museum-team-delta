import User from '/src/models/users.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import errorHandler from '/src/utils/errorHandler.js';
import { NotFoundError } from '/src/utils/errors.js';
import config from '/src/config/config.js';
import logger from '/src/services/loggerService.js';

const login = async (req, res) => {
  const { email, password, rememberMe } = req.body;
  logger.warn(`Login attempt for email: ${email}`);
  const user = await User.findOne({ where: { email } });

  if (!user) {
    logger.error(`Login failed - user not found for email: ${email}`);
    throw new NotFoundError('Invalid email');
  }

  const isPasswordValid = await bcrypt.compare(password, user.pass_hash);
  if (!isPasswordValid) {
    logger.warn(`Login failed - invalid password for email: ${email}`);
    throw new NotFoundError('Invalid credentials');
  }

  user.changed('updatedAt', true);
  await user.save();

  const tokenExpirySeconds = rememberMe ? 5 * 24 * 60 * 60 : 24 * 60 * 60;

  const token = jwt.sign(
    {
      id: user.user_id,
      name: user.name,
      role: user.role,
      email: user.email,
      museum_id: user.museum_id,
      is_verified: user.is_verified
    },
    config.jwtSecret,
    {
      expiresIn: tokenExpirySeconds,
      algorithm: 'HS512'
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
      is_verified: user.is_verified
    },
  });
};

const logout = async (req, res) => {
  logger.warn('Logout request received');
  res.clearCookie('token');
  logger.info('User logged out successfully');
  res.status(200).json({
    data: {
      message: 'Logged out successfully'
    }
  });
}


export default { login: errorHandler(login), logout: errorHandler(logout) };