import passport from 'passport';
import dotenv from 'dotenv';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/users.model.js';

dotenv.config();

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

if (!CLIENT_ID || !CLIENT_SECRET || CLIENT_ID === 'undefined' || CLIENT_SECRET === 'undefined') {
  throw new Error('Google Client ID and Secret must be provided');
}

passport.use(new GoogleStrategy({
  clientID: CLIENT_ID,
  clientSecret: CLIENT_SECRET,
  callbackURL: '/api/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails[0].value;
    const id = profile.id;
    console.log('Google profile:', profile);
    console.log('Google email:', email);
    console.log('Google accessToken:', accessToken);
    console.log("ID", profile.id);

    let user = await User.findOne({ where: { email } });

    if (!user) {
      user = await User.create({
        name: profile.displayName,
        email: email,
        password: "travel-museum",
        profilePic_url: profile.photos[0].value,
        is_verified: true,
        googleId: profile.id
      });
    }

    return done(null, user);
  } catch (err) {
    console.error('Error in Google OAuth:', err);
    return done(err, null);
  }
}));

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});
