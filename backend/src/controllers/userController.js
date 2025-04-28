import { validationResult } from 'express-validator';
import userService from '../services/userService.js';

const REQUIRED_ON_CREATE = ['name', 'email', 'password', 'role'];

function firstErrorMessage(errors) {
  return errors.array()[0].msg;
}


export async function getAllUsers(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 10);

    const filters = req.query;

    const { total, users } = await userService.getUsersPaginated(page, limit, filters);

    return res.status(200).json({
      total,
      page,
      limit,
      users,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json(user);
  } catch (err) {
    return next(err);
  }
}
export async function createUser(req, res, next) {
  try {
    // 1) validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: firstErrorMessage(errors) });
    }

    // 2) sanitize & normalize body
    const body = { ...req.body };
    if (body.museum_id === "") body.museum_id = null;
    if (body.role === 'curator') {
      if (!body.museum_id || isNaN(+body.museum_id)) {
        return res.status(400).json({ message: 'Curator must have a valid museum_id' });
      }
      body.museum_id = +body.museum_id;
    } else {
      body.museum_id = null;
    }

    // 3) handle picture: prefer file upload, else keep the pasted URL
    if (req.file) {
      body.profilePic_url = `/uploads/${req.file.filename}`;
    } else if (body.profilePic_url) {
      // user pasted a URL — leave it in body.profilePic_url
    }

    // 4) create
    const newUser = await userService.createUser(body);
    req.io?.emit("userCreated", newUser); 
    return res.status(201).json(newUser);

  } catch (err) {
    console.error("[CREATE USER ERROR]", err);
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({ message: err.errors[0].message });
    }
    return res.status(500).json({ message: err.message });
  }
}

export async function updateUser(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: firstErrorMessage(errors) });
    }

    const body = { ...req.body };
    if (body.role === 'curator') {
      if (!body.museum_id || isNaN(+body.museum_id)) {
        return res.status(400).json({ message: 'Curator must have a valid museum_id' });
      }
      body.museum_id = +body.museum_id;
    } else {
      body.museum_id = null;
    }

    if (req.file) {
      body.profilePic_url = `/uploads/${req.file.filename}`;
    } else if (body.profilePic_url === undefined) {
      delete body.profilePic_url;
    }

    const updated = await userService.updateUser(req.params.id, body);
    if (!updated) return res.status(404).json({ message: 'User not found' });

    req.io?.emit("userUpdated", updated); 
    return res.status(200).json(updated);
  } catch (err) {
    console.error("[UPDATE USER ERROR]", err);
    return res.status(500).json({ message: err.message });
  }
}

export async function deleteUser(req, res, next) {
  try {
    const count = await userService.deleteUser(req.params.id);
    if (count === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    req.io?.emit("userDeleted", req.params.id);
    return res.status(200).json({ message: 'User successfully deleted' });
  } catch (err) {
    console.error('[DELETE USER ERROR]', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function toggleBlockUser(req, res, next) {
  try {
    const user = await userService.toggleBlock(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    req.io?.emit("userToggledBlocked", user); 

    return res.status(200).json({
      message: `User ${user.is_blocked ? 'blocked' : 'unblocked'}`,
      user
    });
  } catch (err) {
    console.error('[BLOCK USER ERROR]', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

