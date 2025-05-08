import express from 'express';
import multer from 'multer';
import {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  getArtistsByUserId,
  deleteArtist,
  getDashboardArtists,
  getNationalities
} from '../controllers/artistsController.js';
import authMid from '../middleware/authMiddleware.js';
import { ensureRole } from '../middleware/roleMiddleware.js';
import { ensureAccess } from '../middleware/ownershipMiddleware.js';
import Artist from '../models/artists.model.js';
const router = express.Router();
const upload = multer({ dest: 'uploads/' });

//public routes
router.get('/', getArtists);
router.get("/nationalities", getNationalities);
// router.get(
//   '/user/:user_id', 
//   authMid.hasToken, 
//   ensureRole('admin','curator'),
//   getArtistsByUserId
// );
router.get('/dashboard', authMid.hasToken,ensureRole('admin', 'curator'), getDashboardArtists);
router.get('/user/:user_id', authMid.hasToken, ensureRole('admin','curator'), getArtistsByUserId);

router.get('/:id', getArtistById);

//protect routes below

router.post('/', authMid.hasToken,ensureRole('admin', 'curator'), upload.single('artistPic'), createArtist);
router.put('/:id', authMid.hasToken, ensureAccess(Artist, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), upload.single('artistPic'), updateArtist);
router.delete('/:id', authMid.hasToken, ensureAccess(Artist, 'id', { ownerField: 'user_id', museumField: 'museum_id' }), deleteArtist);



export default router;