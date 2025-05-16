import express from 'express';
import authController from '../controllers/authController.js';
import passport from 'passport';
import generateToken from './../utils/generate_token.js';


const router = express.Router();

// Google auth
router.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);
router.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:3000/signin",
    session: true,
  }),
  (req, res) => {
    const user = req.user;
    const token = generateToken(user); 
    res.redirect(
      `http://localhost:3000/oauth-success?token=${token}&user=${encodeURIComponent(JSON.stringify(user))}`
    );
  }
);


router.route('/auth/login').post(authController.login);

router.route('/auth/logout').post(authController.logout);

export default router;