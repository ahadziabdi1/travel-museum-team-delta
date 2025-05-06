import express from 'express';
import multer from 'multer';
import {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  getArtistsByUserId,
  deleteArtist,
  getPaintingsByArtistId

} from '../controllers/artistsController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getArtists);
router.get('/user/:user_id', getArtistsByUserId);
router.get('/:id', getArtistById);
router.post('/', upload.single('artistImage'), createArtist);
router.put('/:id', upload.single('artistImage'), updateArtist);
router.delete('/:id', deleteArtist);
router.get('/:id/paintings', getPaintingsByArtistId);


export default router;