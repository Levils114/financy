import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Simple hash function (same as in user.ts)
function hashPassword(password: string): string {
  return Buffer.from(password).toString('base64');
}

async function main() {
  console.log('🌱 Starting seed...');

  // Clean up existing data
  await prisma.transaction.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create test user
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      password: hashPassword('password123'),
      name: 'Test User',
    },
  });

  console.log('✅ Created test user:', user.email);

  // Create categories
  const categoryExpenses = await prisma.category.create({
    data: {
      name: 'Expenses',
      color: '#FF6B6B',
      icon: 'wallet',
      description: 'Despesas gerais e compromissos financeiros',
      userId: user.id,
    },
  });

  const categoryIncome = await prisma.category.create({
    data: {
      name: 'Income',
      color: '#51CF66',
      icon: 'dollar-sign',
      description: 'Receitas e entradas de dinheiro',
      userId: user.id,
    },
  });

  const categoryFood = await prisma.category.create({
    data: {
      name: 'Food',
      color: '#FFD93D',
      icon: 'utensils',
      description: 'Gastos com alimentação e refeições',
      userId: user.id,
    },
  });

  console.log('✅ Created categories');

  // Create transactions
  await prisma.transaction.create({
    data: {
      description: 'Salary',
      amount: 5000,
      type: 'income',
      categoryId: categoryIncome.id,
      userId: user.id,
      date: new Date('2024-01-01'),
    },
  });

  await prisma.transaction.create({
    data: {
      description: 'Lunch',
      amount: 25.50,
      type: 'expense',
      categoryId: categoryFood.id,
      userId: user.id,
      date: new Date('2024-01-05'),
    },
  });

  await prisma.transaction.create({
    data: {
      description: 'Rent',
      amount: 1200,
      type: 'expense',
      categoryId: categoryExpenses.id,
      userId: user.id,
      date: new Date('2024-01-10'),
    },
  });

  console.log('✅ Created transactions');
  console.log('🌱 Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
