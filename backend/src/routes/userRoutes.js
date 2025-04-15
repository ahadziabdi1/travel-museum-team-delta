import express from 'express';
import {
    getAllUsers,
    getUserById,
    registerUser,
    loginUser,
    updateUser,
    deleteUser
} from '../controllers/userController.js';

const router = express.Router();

// Routes
router.get('/', getAllUsers);         
router.get('/:id', getUserById);         // GET /api/users/:id
router.post('/register', registerUser);  // POST /api/users/register
router.post('/login', loginUser);        // POST /api/users/login
router.put('/:id', updateUser);          // PUT /api/users/:id
router.delete('/:id', deleteUser);       // DELETE /api/users/:id

export default router;
