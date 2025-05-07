import User from '/src/models/users.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import errorHandler from '/src/utils/errorHandler.js'; 
import { NotFoundError } from '/src/utils/errors.js';
import config from '/src/config/config.js';

const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) throw new NotFoundError('Invalid email');
  
    const isPasswordValid = await bcrypt.compare(password, user.pass_hash);
    if (!isPasswordValid) throw new NotFoundError('Invalid password');
  
    const token = jwt.sign(
      { id: user.user_id, name: user.name, role: user.role, email: user.email, museum_id: user.museum_id, is_verified: user.is_verified },
      config.jwtSecret,
      { 
        expiresIn: Number(config.jwtExpiration),
        algorithm: 'HS512'
      }
    );
    console.log('Token:', token);
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: config.jwtExpiration * 1000,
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
    res.clearCookie('token');
    res.status(200).json({
        data: {
            message: 'Logged out successfully'
        }
    });
}


export default { login: errorHandler(login), logout: errorHandler(logout) };