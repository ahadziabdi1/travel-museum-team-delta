import express from 'express';
import * as museumController from '../controllers/museumController.js';
import upload from '../middleware/multer.js';

const router = express.Router();

router.get('/', museumController.getAllMuseums);
router.get('/:id', museumController.getMuseumById);
router.post('/', upload.single('museumPic'), museumController.createMuseum);
router.put('/:id', upload.single('museumPic'), museumController.updateMuseum);
router.delete('/:id', museumController.deleteMuseum);

export default router;
