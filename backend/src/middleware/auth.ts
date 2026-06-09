import { verifyToken } from '../lib/jwt.js';
import { Context } from '../types/context.js';

export function getContextFromRequest(req: any): Context {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return {
      isAuthenticated: false,
    };
  }

  const decoded = verifyToken(token);

  if (!decoded) {
    return {
      isAuthenticated: false,
    };
  }

  return {
    userId: decoded.userId,
    email: decoded.email,
    isAuthenticated: true,
  };
}

export function requireAuth(context: Context) {
  if (!context.isAuthenticated || !context.userId) {
    throw new Error('Unauthorized');
  }
  return context.userId;
}
