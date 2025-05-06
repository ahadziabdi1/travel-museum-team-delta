import express from 'express';
import multer from 'multer';
import {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  getArtistsByUserId,
<<<<<<< HEAD
  deleteArtist
=======
  deleteArtist,
  getPaintingsByArtistId
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9
} from '../controllers/artistsController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getArtists);
router.get('/user/:user_id', getArtistsByUserId);
router.get('/:id', getArtistById);
router.post('/', upload.single('artistImage'), createArtist);
router.put('/:id', upload.single('artistImage'), updateArtist);
router.delete('/:id', deleteArtist);
<<<<<<< HEAD
=======
router.get('/:id/paintings', getPaintingsByArtistId);
>>>>>>> 046e7c3ac99f9e5dd9fa4b69b881850f650624c9

export default router;