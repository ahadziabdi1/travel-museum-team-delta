import jwt from 'jsonwebtoken';
import config from '/src/config/config.js';
import errorHandler from '/src/utils/errorHandler.js';
import { NotLoggedIn, Unauthorized } from '/src/utils/errors.js';

const hasToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.startsWith('Bearer ') 
      ? authHeader.split(' ')[1] 
      : req.cookies?.token;
  
    if (!token) throw new NotLoggedIn('User not authenticated!');
  
    jwt.verify(token, config.jwtSecret, (err, decoded) => {
      if (err) return next(new Unauthorized('Invalid token!'));
  
      req.id = decoded.id;
      req.email = decoded.email;
      req.name = decoded.name;
      req.role = decoded.role;
      //farise morao sam lp 
      req.user = {
        id: decoded.id,
        email: decoded.email,
        name: decoded.name,
        role: decoded.role
      };
  
      next(); 
    });
  };
  


  const isAdmin = (req, res, next) => {
    const { id } = req.params;
    // console.log('User role:', req.role);
    // console.log('User ID from token:', req.id);
    // console.log('Requested ID from params:', id);

    if (!(req.role === 'admin' || req.id == id)) {
        throw new Unauthorized('You do not have permission to access this resource!');
    }
    next();
};



export default { hasToken: errorHandler(hasToken), isAdmin: errorHandler(isAdmin) };