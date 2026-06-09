import { PrismaClient } from '@prisma/client';
import { generateToken } from '../lib/jwt.js';
import { Context } from '../types/context.js';
import { requireAuth } from '../middleware/auth.js';

const prisma = new PrismaClient();

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

// Simple hash function (in production, use bcrypt)
function hashPassword(password: string): string {
  return Buffer.from(password).toString('base64');
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export const userResolvers = {
  Query: {
    me: async (_: any, __: any, context: Context) => {
      const userId = requireAuth(context);

      const user = await prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    },
  },

  Mutation: {
    register: async (_: any, args: RegisterInput) => {
      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: args.email },
      });

      if (existingUser) {
        throw new Error('Email already in use');
      }

      // Create new user
      const user = await prisma.user.create({
        data: {
          email: args.email,
          password: hashPassword(args.password),
          name: args.name,
        },
      });

      // Generate token
      const token = generateToken(user.id, user.email);

      return {
        token,
        user,
      };
    },

    login: async (_: any, args: LoginInput) => {
      // Find user by email
      const user = await prisma.user.findUnique({
        where: { email: args.email },
      });

      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Verify password
      if (!verifyPassword(args.password, user.password)) {
        throw new Error('Invalid email or password');
      }

      // Generate token
      const token = generateToken(user.id, user.email);

      return {
        token,
        user,
      };
    },
  },
};
