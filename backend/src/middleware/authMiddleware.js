import jwt from 'jsonwebtoken';
import config from '/src/config/config.js';
import errorHandler from '/src/utils/errorHandler.js';
import { NotLoggedIn, Unauthorized } from '/src/utils/errors.js';

const hasToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : req.cookies?.token;

    if (!token) {
      console.log('No token found');
      return res.status(401).json({ error: true, message: 'User not authenticated!' });
      
    }

  jwt.verify(token, config.jwtSecret, (err, decoded) => {
    if (err) return next(new Unauthorized('Invalid token!'));

    req.id = decoded.id;
    req.email = decoded.email;
    req.name = decoded.name;
    req.role = decoded.role;
    req.museum_id = decoded.museum_id;
    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role,
      museum_id: decoded.museum_id
    };

    next();
  });
};




const ensureAdmin = (req, res, next) => {
  if (req.role !== 'admin') {
    throw new Unauthorized('Forbidden: admin only');
  }
  next();
};

const ensureSelfOrAdmin = (req, res, next) => {
  const targetId = Number(req.params.id);
  if (req.role === 'admin' || req.user.id === targetId) {
    return next();
  }
  throw new Unauthorized('Forbidden: can only access your own resource');
};

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : req.cookies?.token;

  if (!token) {
    return next();
  }

  jwt.verify(token, config.jwtSecret, (err, decoded) => {
    if (err) {
      return next();
    }

    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role,
      museum_id: decoded.museum_id
    };

    next();
  });
};



export default {
  hasToken: errorHandler(hasToken),
  ensureAdmin: errorHandler(ensureAdmin),
  ensureSelfOrAdmin: errorHandler(ensureSelfOrAdmin),
  optionalAuth: errorHandler(optionalAuth),
};