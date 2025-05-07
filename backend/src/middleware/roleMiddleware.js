import { Unauthorized } from '../utils/errors.js';

export function ensureRole(...roles) {
  return (req, res, next) => {
    const userRole = req.user?.role;
    if (!userRole || !roles.includes(userRole)) {
      throw new Unauthorized(`Only ${roles.join(' or ')} can perform this action`);
    }
    next();
  };
}
