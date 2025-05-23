import { NotFoundError, Unauthorized } from '../utils/errors.js';
import logger from '../services/loggerService.js'

export function ensureAccess(
  Model,
  idParam = 'id',
  { ownerField = 'user_id',
    museumField = 'museum_id' } = {}
) {
  return async (req, res, next) => {
    const pk = req.params[idParam];

    const resource = await Model.findByPk(pk);
    if (!resource) {
      logger.warn(`${Model.name} not found: ID=${pk}`);
      throw new NotFoundError(`${Model.name} not found`);
    }

    const { role, id: userId, museum_id: userMuseum } = req.user || {};

    if (role === 'admin') {
      return next();
    }

    if (
      role === 'curator' &&
      (
        resource[ownerField] === userId ||
        (userMuseum != null && resource[museumField] === userMuseum)
      )
    ) {
      return next();
    }

    throw new Unauthorized('You do not have permission to access this resource');
  };
}