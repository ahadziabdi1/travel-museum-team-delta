import express from 'express';
import { body, param } from 'express-validator';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.get('/', userController.getAllUsers);
router.get('/:id', param('id').isInt(), userController.getUserById);
router.post('/', body('email').isEmail(), userController.createUser);
router.put('/:id', param('id').isInt(), userController.updateUser);
router.delete('/:id', param('id').isInt(), userController.deleteUser);

export default router;


