import jwt from 'jsonwebtoken';

export function decodeToken(token: string) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  try {
    return jwt.verify(token, secret);
  } catch (err) {
    console.error('JWT decode error:', err);
    return null;
  }
}
