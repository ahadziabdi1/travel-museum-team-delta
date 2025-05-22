import userService from '../services/userService.js';
import { sendMail } from '../services/mail_service.js';
import bcrypt from 'bcryptjs';
import logger from '../services/loggerService.js';

/** Register a new visitor or curator  */
export async function createUser(req, res, next) {
  try {
    const body = { ...req.body };

    if (body.museum_id === '') body.museum_id = null;
    if (body.role === 'curator' && !body.museum_id) {
      return res.status(400).json({ message: 'Curator must have museum_id' });
    }
    if (req.file) body.profilePic_url = `/uploads/${req.file.filename}`;

    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    body.verificationToken = verificationCode;
    body.verificationTokenExpiry = new Date(Date.now() + 15 * 60 * 1000); // 1 minute

    const newUser = await userService.createUser(body);
    const obj = newUser.get({ plain: true });
    delete obj.pass_hash; delete obj.pass_salt; delete obj.password;

    const greeting = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7f6; padding: 40px; border-radius: 15px; max-width: 650px; margin: auto; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
        <div style="background-color: #ffffff; border-radius: 15px; padding: 30px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);">
          <h2 style="font-size: 24px; color: #007bff; text-align: center; margin-bottom: 20px;">Hello ${obj.name},</h2>
          <p style="font-size: 16px; color: #555555; text-align: center; line-height: 1.6;">
            Thank you for registering! We're excited to have you on board. To get started, please enter the verification code below.
          </p>
          <div style="margin-top: 30px; text-align: center;">
            <div style="font-size: 32px; font-weight: bold; background-color: #007bff; color: #ffffff; padding: 15px 25px; border-radius: 10px; display: inline-block; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);">
              ${verificationCode}
            </div>
          </div>
          <p style="font-size: 16px; color: #555555; text-align: center; margin-top: 20px; line-height: 1.6;">
            Please enter this code on the verification page to complete the activation of your account.
          </p>
          <div style="text-align: center; margin-top: 30px;">
            <p style="font-size: 14px; color: #888888;">If you did not request this email, please ignore it.</p>
          </div>
        </div>
      </div>
    `;

    try {
      await sendMail(obj.email, 'Verify your email - Art Museum App', greeting);
      logger.info(`Verification email sent to ${obj.email}`);
    } catch (emailErr) {
      // log it, but do NOT re-throw
      console.error('Could not send verification email:', emailErr);
    }

    // now emit socket and send the 201 response regardless of email outcome
    req.io?.emit('userCreated', obj);
    return res
      .status(201)
      .json({
        message: 'User created successfully. Please verify your email.',
        data: obj
      });
  } catch (err) {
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
      .json({ message: 'Fetched users', data: { total, page, limit, users } });
  } catch (err) {
    next(err);
  }
}

/** Fetch one user by ID (admin or self) */
export async function getUserById(req, res, next) {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res
      .status(200)
      .json({ message: 'Fetched user', data: user });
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
    if (body.role === 'curator' && !body.museum_id) {
      return res.status(400).json({ message: 'Curator must have museum_id' });
    }
    if (req.file) body.profilePic_url = `/uploads/${req.file.filename}`;

    const updated = await userService.updateUser(req.params.id, body);
    if (!updated) return res.status(404).json({ message: 'User not found' });

    const obj = updated.get({ plain: true });
    delete obj.pass_hash; delete obj.pass_salt; delete obj.password;

    req.io?.emit('userUpdated', obj);
    return res
      .status(200)
      .json({ message: 'User updated successfully', data: obj });
  } catch (err) {
    next(err);
  }
}

/** Update your own profile */
export async function updateCurrentUser(req, res, next) {
  req.params.id = req.user.id;
  return updateUser(req, res, next);
}

/** Delete any user (admin or self) */
export async function deleteUser(req, res, next) {
  try {
    const count = await userService.deleteUser(req.params.id);
    if (count === 0) return res.status(404).json({ message: 'User not found' });

    req.io?.emit('userDeleted', req.params.id);
    return res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
}

/** Delete your own account */
export async function deleteCurrentUser(req, res, next) {
  req.params.id = req.user.id;
  return deleteUser(req, res, next);
}

/** Toggle block/unblock a user */
export async function toggleBlockUser(req, res, next) {
  try {
    const user = await userService.toggleBlock(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const obj = user.get({ plain: true });
    delete obj.pass_hash; delete obj.pass_salt; delete obj.password;

    req.io?.emit('userToggledBlocked', obj);
    return res
      .status(200)
      .json({ message: `User ${obj.is_blocked ? 'blocked' : 'unblocked'} successfully`, data: obj });
  } catch (err) {
    next(err);
  }
}

/** Verify email by token */
export async function verifyEmail(req, res, next) {
  try {
    const token = req.params.token;
    const user = await userService.verifyUserByToken(token);
    if (!user) return res.status(400).json({ message: 'Invalid or expired token' });

    return res.status(200).json({ message: 'Email successfully verified' });
  } catch (err) {
    next(err);
  }
}

/** Verify email using code (after signup) */
export async function verifyCode(req, res, next) {
  try {
    const { email, code } = req.body;
    const user = await userService.getUserByEmail(email);
    logger.info('User:', user);
    if (!user || user.verificationToken !== code || new Date() > user.verificationTokenExpiry) {
      return res.status(400).json({ message: 'Invalid or expired codee..' });
    }

    await userService.markUserVerified(user.user_id);
    return res.status(200).json({ message: 'Email verified successfully' });
  } catch (err) {
    next(err);
  }
}
export async function sendPasswordResetCode(req, res, next) {
  try {
    const { email } = req.body;
    const user = await userService.getUserByEmail(email);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 15 * 60 * 1000); // 1 minute

    await userService.updateUser(user.user_id, {
      passwordResetCode: resetCode,
      passwordResetCodeExpiry: expiry,
    });

    const emailContent = `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f8; padding: 40px 20px; color: #333;">
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); padding: 30px;">
      <h2 style="color: #0056b3; margin-bottom: 20px;">🔐 Reset Your Password</h2>
      <p style="font-size: 16px; line-height: 1.6;">
        You requested to reset your password. Please use the verification code below to proceed. 
        This code is valid for <strong>1 minute</strong>.
      </p>
      <div style="margin: 30px 0; text-align: center;">
        <span style="display: inline-block; font-size: 32px; font-weight: bold; color: #007bff; letter-spacing: 2px; padding: 12px 24px; background-color: #e6f0ff; border-radius: 6px;">
          ${resetCode}
        </span>
      </div>
      <p style="font-size: 14px; color: #666;">
        If you did not request a password reset, you can safely ignore this email.
      </p>
      <p style="font-size: 14px; color: #999; margin-top: 30px;">
        – Your Travel Museum Team
      </p>
    </div>
  </div>
`;


    await sendMail(email, 'Password Reset Code - Art Museum App', emailContent);
    return res.status(200).json({ message: 'Reset code sent to your email.' });
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: 'New password and confirmation do not match' });
    }

    await userService.changePassword(req.user.id, currentPassword, newPassword);

    return res.status(200).json({ message: 'Password changed successfully' });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ message: err.message });
    next(err);
  }
}

export async function verifyPasswordResetCode(req, res, next) {
  try {
    const { email, code } = req.body;
    const user = await userService.getUserByEmail(email);

    if (
      !user ||
      user.passwordResetCode !== code ||
      new Date() > user.passwordResetCodeExpiry
    ) {
      return res.status(400).json({ message: 'Invalid or expired code.' });
    }

    return res.status(200).json({ message: 'Code verified. You can reset your password.' });
  } catch (err) {
    next(err);
  }
}
export async function resetPasswordWithCode(req, res, next) {
  try {
    const { email, code, newPassword } = req.body;

    const user = await userService.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (user.passwordResetCode !== code) {
      return res.status(400).json({ message: 'Invalid code' });
    }

    const salt = await bcrypt.genSalt(10);
    user.pass_salt = salt;
    user.pass_hash = await bcrypt.hash(newPassword, salt);

    await userService.updateUser(user.user_id, { pass_hash: user.pass_hash, pass_salt: user.pass_salt });

    return res.status(200).json({ message: 'Password reset successfully' });
  } catch (err) {
    next(err);
  }
}


