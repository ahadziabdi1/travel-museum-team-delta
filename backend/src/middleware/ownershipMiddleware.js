import { NotFoundError, Unauthorized } from '../utils/errors.js';

export function ensureAccess(
  Model,
  idParam      = 'id',
  { ownerField  = 'user_id',
    museumField = 'museum_id' } = {}
) {
  return async (req, res, next) => {
    const pk       = req.params[idParam];
    const resource = await Model.findByPk(pk);
    if (!resource) throw new NotFoundError(`${Model.name} not found`);

    const { role, id: userId, museum_id: userMuseum } = req.user;

    if (role === 'admin') return next();
    if (resource[ownerField] === userId) return next();
    if (role === 'curator' && userMuseum != null && resource[museumField] === userMuseum) {
      return next();
    }

    throw new Unauthorized('You do not have permission to access this resource');
  };
}
