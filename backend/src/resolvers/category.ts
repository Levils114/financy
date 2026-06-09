import { PrismaClient } from '@prisma/client';
import { Context } from '../types/context.js';
import { requireAuth } from '../middleware/auth.js';

const prisma = new PrismaClient();

export interface CreateCategoryInput {
  name: string;
  color?: string;
  icon?: string;
  description?: string;
}

export interface UpdateCategoryInput {
  id: string;
  name?: string;
  color?: string;
  icon?: string;
  description?: string;
}

export const categoryResolvers = {
  Query: {
    categories: async (_: any, __: any, context: Context) => {
      const userId = requireAuth(context);

      const categories = await prisma.category.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });

      return categories;
    },

    category: async (_: any, args: { id: string }, context: Context) => {
      const userId = requireAuth(context);

      const category = await prisma.category.findUnique({
        where: { id: args.id },
      });

      if (!category || category.userId !== userId) {
        throw new Error('Category not found');
      }

      return category;
    },
  },

  Mutation: {
    createCategory: async (
      _: any,
      args: CreateCategoryInput,
      context: Context
    ) => {
      const userId = requireAuth(context);

      // Check if category with same name already exists for this user
      const existingCategory = await prisma.category.findFirst({
        where: {
          userId,
          name: args.name,
        },
      });

      if (existingCategory) {
        throw new Error('Category with this name already exists');
      }

      const category = await prisma.category.create({
        data: {
          name: args.name,
          color: args.color || '#000000',
          icon: args.icon || '',
          description: args.description || '',
          userId,
        },
      });

      return category;
    },

    updateCategory: async (
      _: any,
      args: UpdateCategoryInput,
      context: Context
    ) => {
      const userId = requireAuth(context);

      // Check if category exists and belongs to user
      const category = await prisma.category.findUnique({
        where: { id: args.id },
      });

      if (!category || category.userId !== userId) {
        throw new Error('Category not found');
      }

      // Check if new name conflicts with another category
      if (args.name) {
        const existingCategory = await prisma.category.findFirst({
          where: {
            userId,
            name: args.name,
            id: { not: args.id },
          },
        });

        if (existingCategory) {
          throw new Error('Category with this name already exists');
        }
      }

      const updatedCategory = await prisma.category.update({
        where: { id: args.id },
        data: {
          name: args.name,
          color: args.color,
          icon: args.icon,
          description: args.description,
        },
      });

      return updatedCategory;
    },

    deleteCategory: async (_: any, args: { id: string }, context: Context) => {
      const userId = requireAuth(context);

      // Check if category exists and belongs to user
      const category = await prisma.category.findUnique({
        where: { id: args.id },
      });

      if (!category || category.userId !== userId) {
        throw new Error('Category not found');
      }

      await prisma.category.delete({
        where: { id: args.id },
      });

      return true;
    },
  },
};
