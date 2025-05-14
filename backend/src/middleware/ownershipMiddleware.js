// src/middleware/ownershipMiddleware.js
import { NotFoundError, Unauthorized } from '../utils/errors.js';

export function ensureAccess(
  Model,
  idParam      = 'id',
  { ownerField  = 'user_id',
    museumField = 'museum_id' } = {}
) {
  return async (req, res, next) => {
    // 1) record must exist
    const pk       = req.params[idParam];
    const resource = await Model.findByPk(pk);
    if (!resource) {
      throw new NotFoundError(`${Model.name} not found`);
    }

    // 2) user must already be attached by authMiddleware
    const { role, id: userId, museum_id: userMuseum } = req.user || {};

    // 3) admins allowed
    if (role === 'admin') {
      return next();
    }

    // 4) curators allowed if owner OR same-museum
    if (
      role === 'curator' &&
      (
        resource[ownerField] === userId ||
        (userMuseum != null && resource[museumField] === userMuseum)
      )
    ) {
      return next();
    }

    // 5) otherwise forbidden
    throw new Unauthorized('You do not have permission to access this resource');
  };
}
