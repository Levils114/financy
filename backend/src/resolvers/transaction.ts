import { PrismaClient } from '@prisma/client';
import { Context } from '../types/context.js';
import { requireAuth } from '../middleware/auth.js';

const prisma = new PrismaClient();

export interface CreateTransactionInput {
  description: string;
  amount: number;
  type: string;
  categoryId: string;
  date: string;
}

export interface UpdateTransactionInput {
  id: string;
  description?: string;
  amount?: number;
  type?: string;
  categoryId?: string;
  date?: string;
}

export const transactionResolvers = {
  Query: {
    transactions: async (
      _: any,
      args: { 
        limit?: number; 
        offset?: number; 
        search?: string; 
        type?: string; 
        categoryId?: string; 
        date?: string; 
      },
      context: Context
    ) => {
      const userId = requireAuth(context);

      const limit = args.limit || 50;
      const offset = args.offset || 0;

      // Build where clause with filters
      const where: any = { userId };

      if (args.search) {
        where.description = { contains: args.search };
      }

      if (args.type && args.type !== 'all') {
        where.type = args.type;
      }

      if (args.categoryId && args.categoryId !== 'all') {
        where.categoryId = args.categoryId;
      }

      if (args.date) {
        // Filter transactions from the selected month and earlier
        // The date parameter contains the last day of the selected month
        const endOfMonth = new Date(args.date);
        where.date = { lte: endOfMonth };
      }

      const transactions = await prisma.transaction.findMany({
        where,
        include: { category: true },
        orderBy: { date: 'desc' },
        take: limit,
        skip: offset,
      });

      return transactions;
    },

    transaction: async (
      _: any,
      args: { id: string },
      context: Context
    ) => {
      const userId = requireAuth(context);

      const transaction = await prisma.transaction.findUnique({
        where: { id: args.id },
        include: { category: true },
      });

      if (!transaction || transaction.userId !== userId) {
        throw new Error('Transaction not found');
      }

      return transaction;
    },
  },

  Mutation: {
    createTransaction: async (
      _: any,
      args: CreateTransactionInput,
      context: Context
    ) => {
      const userId = requireAuth(context);

      // Verify category exists and belongs to user
      const category = await prisma.category.findUnique({
        where: { id: args.categoryId },
      });

      if (!category || category.userId !== userId) {
        throw new Error('Category not found');
      }

      // Validate amount
      if (args.amount <= 0) {
        throw new Error('Amount must be greater than 0');
      }

      // Validate type
      if (!['income', 'expense'].includes(args.type)) {
        throw new Error('Type must be either "income" or "expense"');
      }

      const transaction = await prisma.transaction.create({
        data: {
          description: args.description,
          amount: args.amount,
          type: args.type,
          categoryId: args.categoryId,
          date: new Date(args.date),
          userId,
        },
        include: { category: true },
      });

      return transaction;
    },

    updateTransaction: async (
      _: any,
      args: UpdateTransactionInput,
      context: Context
    ) => {
      const userId = requireAuth(context);

      // Check if transaction exists and belongs to user
      const transaction = await prisma.transaction.findUnique({
        where: { id: args.id },
      });

      if (!transaction || transaction.userId !== userId) {
        throw new Error('Transaction not found');
      }

      // If categoryId is being updated, verify it exists and belongs to user
      if (args.categoryId) {
        const category = await prisma.category.findUnique({
          where: { id: args.categoryId },
        });

        if (!category || category.userId !== userId) {
          throw new Error('Category not found');
        }
      }

      // Validate amount if provided
      if (args.amount !== undefined && args.amount <= 0) {
        throw new Error('Amount must be greater than 0');
      }

      // Validate type if provided
      if (args.type && !['income', 'expense'].includes(args.type)) {
        throw new Error('Type must be either "income" or "expense"');
      }

      const updatedTransaction = await prisma.transaction.update({
        where: { id: args.id },
        data: {
          description: args.description,
          amount: args.amount,
          type: args.type,
          categoryId: args.categoryId,
          date: args.date ? new Date(args.date) : undefined,
        },
        include: { category: true },
      });

      return updatedTransaction;
    },

    deleteTransaction: async (
      _: any,
      args: { id: string },
      context: Context
    ) => {
      const userId = requireAuth(context);

      // Check if transaction exists and belongs to user
      const transaction = await prisma.transaction.findUnique({
        where: { id: args.id },
      });

      if (!transaction || transaction.userId !== userId) {
        throw new Error('Transaction not found');
      }

      await prisma.transaction.delete({
        where: { id: args.id },
      });

      return true;
    },
  },
};
