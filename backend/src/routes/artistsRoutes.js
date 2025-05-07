import express from 'express';
import multer from 'multer';
import {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  getArtistsByUserId,
  deleteArtist,
  getDashboardArtists
} from '../controllers/artistsController.js';
import authMid from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import Artist from '../models/artists.model.js';
const router = express.Router();
const upload = multer({ dest: 'uploads/' });

//public routes
router.get('/', getArtists);
router.get('/user/:user_id', getArtistById);
//protect routes below
router.use(authMid.hasToken);
router.get('/dashboard', ensureRole('admin', 'curator'), getDashboardArtists);
router.post('/', ensureRole('admin', 'curator'), upload.single('artistImage'), createArtist);
router.put('/:id', authMid.hasToken, ensureAccess(Artist, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), upload.single('artistImage'), updateArtist);
router.delete('/:id', authMid.hasToken, ensureAccess(Artist, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), deleteArtist);
router.get('/user/:user_id', authMid.hasToken, (req, res, next) => {
  const uid = Number(req.params.user_id);
  if (req.user.role === 'admin' || req.user.id === uid) return next();
  return res.status(403).json({ error: 'Forbidden' });
},
  getArtistsByUserId
);


export default router;