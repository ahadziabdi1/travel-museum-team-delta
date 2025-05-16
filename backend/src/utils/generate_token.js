import jwt from 'jsonwebtoken';

export default function generateToken (user)  {
  return jwt.sign(
    { id: user.user_id, email: user.email, name: user.name }, 
    process.env.JWT_SECRET, 
    { expiresIn: '1d' }
  );
};


