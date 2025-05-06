<<<<<<< HEAD
// src/controllers/userController.js
import userService from "../services/userService.js";

/** Register a new visitor or curator */
export async function createUser(req, res, next) {
  try {
    const body = { ...req.body };
    // normalize museum_id
    if (body.museum_id === "" || body.museum_id === "null") {
      body.museum_id = null;
    }
    // file → URL
    if (req.file) {
      body.profilePic_url = `/uploads/${req.file.filename}`;
    }
    // business rule: curator needs museum
    if (body.role === "curator" && !body.museum_id) {
      return res
        .status(400)
        .json({ error: "Curator must have a museum selected" });
    }

    const newUser = await userService.createUser(body);
    const obj = newUser.get({ plain: true });
    delete obj.pass_hash;
    delete obj.pass_salt;
    delete obj.password;

    req.io?.emit("userCreated", obj);
    return res
      .status(201)
      .json({ message: "User created successfully", data: obj });

  } catch (err) {
    // uniqueness / museum_id rule errors
    if (
      err.message.includes("already exists") ||
      err.message.includes("museum_id can only be set")
    ) {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

/** Paginated & filtered list (admin only) */
export async function getAllUsers(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 10);
    const { page: _, limit: __, ...filters } = req.query;

    const { total, users } = await userService.getUsersPaginated(
      page, limit, filters
    );
    return res
      .status(200)
      .json({ message: "Fetched users", data: { total, page, limit, users } });
  } catch (err) {
    next(err);
  }
}


/** Fetch one user by ID (admin or self) */
export async function getUserById(req, res, next) {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    return res.status(200).json({ message: "Fetched user", data: user });

  } catch (err) {
    next(err);
  }
}


/** Fetch your own profile */
export async function getCurrentUser(req, res, next) {
  req.params.id = req.user.id;
  return getUserById(req, res, next);
}

/** Update any user (admin or self) */
export async function updateUser(req, res, next) {
  try {
    const body = { ...req.body };

    // normalize booleans
    body.is_verified = body.is_verified === "true" || body.is_verified === true;
    body.is_blocked  = body.is_blocked  === "true" || body.is_blocked  === true;
    // normalize museum_id
    if (body.museum_id === "" || body.museum_id === "null") {
      body.museum_id = null;
    } else if (body.museum_id) {
      body.museum_id = parseInt(body.museum_id, 10);
    }
    // handle file upload
    if (req.file) {
      body.profilePic_url = `/uploads/${req.file.filename}`;
    } else if (body.profilePic_url === "null" || body.profilePic_url === null) {
      body.profilePic_url = null;
    }
    // business rule: curator needs museum
    if (body.role === "curator" && !body.museum_id) {
      return res
        .status(400)
        .json({ error: "Curator must have a museum selected" });

    }
    if (req.file) body.profilePic_url = `/uploads/${req.file.filename}`;

    const updated = await userService.updateUser(req.params.id, body);
    if (!updated) {
      return res.status(404).json({ error: "User not found" });
    }

    const obj = updated.get({ plain: true });

    delete obj.pass_hash;
    delete obj.pass_salt;
    delete obj.password;

    req.io?.emit("userUpdated", obj);
    return res
      .status(200)
      .json({ message: "User updated successfully", data: obj });
  } catch (err) {
    if (
      err.message.includes("already exists") ||
      err.message.includes("museum_id can only be set")
    ) {
      return res.status(400).json({ error: err.message });
    }

    next(err);
  }
}


/** Update your own profile */

export async function updateCurrentUser(req, res, next) {
  req.params.id = req.user.id;
  return updateUser(req, res, next);
}


/** Delete any user */
export async function deleteUser(req, res, next) {
  try {
    const count = await userService.deleteUser(req.params.id);
    if (count === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    req.io?.emit("userDeleted", req.params.id);
    return res.status(200).json({ message: "User deleted successfully" });

  } catch (err) {
    next(err);
  }
}


/** Delete your own account */

export async function deleteCurrentUser(req, res, next) {
  req.params.id = req.user.id;
  return deleteUser(req, res, next);
}


/** Toggle block/unblock user */
export async function toggleBlockUser(req, res, next) {
  try {
    const user = await userService.toggleBlock(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const obj = user.get({ plain: true });
    delete obj.pass_hash; delete obj.pass_salt; delete obj.password;
    req.io?.emit("userToggledBlocked", obj);
    return res
      .status(200)
      .json({
        message: `User ${obj.is_blocked ? "blocked" : "unblocked"} successfully`,
        data: obj,

      });
  } catch (err) {
    next(err);
  }
}
