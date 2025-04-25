import express from 'express';
import multer from 'multer'; 
import {
  createArtist,
  getArtists,
  getArtistById,
  updateArtist,
  deleteArtist
} from '../controllers/artistsController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getArtists);
router.get('/:id', getArtistById);
router.post('/', upload.single('file'), createArtist);
router.put('/:id', upload.single('file'), updateArtist);
router.delete('/:id', deleteArtist);

export default router;