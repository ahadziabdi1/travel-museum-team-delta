import { validationResult } from 'express-validator';
import userService from '../services/userService.js'; 

export async function getAllUsers(req, res, next) {
  try {
    const users = await userService.getAllUsers();
    return res.status(200).json(users);
  } catch (err) {
    return next(err);
  }
}

export async function getUserById(req, res, next) {
  try {
    const userId = req.params.id;
    const user = await userService.getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json(user);
  } catch (err) {
    return next(err);
  }
}

export const createUser = async (req, res, next) => {
  try {
    console.log('[DEBUG] Incoming data:', req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('[VALIDATION ERRORS]', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const data = req.body;
    const newUser = await userService.createUser(data);

    return res.status(201).json(newUser);
  } catch (err) {
    console.error('[ERROR] Failed to create user:', err);

    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: 'Validation error',
        details: err.errors.map(e => ({
          message: e.message,
          path: e.path,
          value: e.value
        }))
      });
    }

    return res.status(500).json({ error: err.message });
  }
}

export async function updateUser(req, res, next) {
  try {
    const userId = req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const data = req.body;
    const updatedUser = await userService.updateUser(userId, data);
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json(updatedUser);
  } catch (err) {
    return next(err);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const userId = req.params.id;
    const deletedCount = await userService.deleteUser(userId);
    if (deletedCount === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}
