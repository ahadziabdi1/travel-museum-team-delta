import express from 'express';
import * as museumController from '../controllers/museumController.js';


const router = express.Router();

router.get('/', museumController.getAllMuseums);
router.get('/:id', museumController.getMuseumById);
router.post('/', museumController.createMuseum);
router.put('/:id', museumController.updateMuseum);
router.delete('/:id', museumController.deleteMuseum);

export default router;
