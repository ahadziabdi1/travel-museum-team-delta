import express from 'express';
import { getMuseums } from '../controllers/museumController.js';

const router = express.Router();

router.get('/', getMuseums);

export default router;
