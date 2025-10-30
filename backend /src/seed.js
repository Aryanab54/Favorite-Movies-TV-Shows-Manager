import prisma from './utils/prisma.js';

import bcrypt from 'bcryptjs';

async function main() {
  console.log('Seeding database...');
  
  // Create or get demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      password: hashedPassword,
      name: 'Demo User'
    }
  });

  // Delete existing entries for this user
  await prisma.entry.deleteMany({
    where: { userId: user.id }
  });

  const seedData = [
    {
      title: 'Inception',
      type: 'MOVIE',
      director: 'Christopher Nolan',
      budget: '$160M',
      location: 'LA, Paris, Tokyo',
      duration: '148 min',
      year: '2010',
      poster: '/uploads/inception.jpeg',
      userId: user.id
    },
    {
      title: 'Breaking Bad',
      type: 'TV_SHOW',
      director: 'Vince Gilligan',
      budget: '$3M/episode',
      location: 'Albuquerque, New Mexico',
      duration: '49 min/episode',
      year: '2008-2013',
      poster: '/uploads/breaking-bad.jpeg',
      userId: user.id
    },
    {
      title: 'The Dark Knight',
      type: 'MOVIE',
      director: 'Christopher Nolan',
      budget: '$185M',
      location: 'Chicago, Pittsburgh',
      duration: '152 min',
      year: '2008',
      poster: '/uploads/dark-knight.jpeg',
      userId: user.id
    },
    {
      title: 'Stranger Things',
      type: 'TV_SHOW',
      director: 'The Duffer Brothers',
      budget: '$30M/season',
      location: 'Atlanta, Georgia',
      duration: '50 min/episode',
      year: '2016-2025',
      poster: '/uploads/stranger-things.jpeg',
      userId: user.id
    }
  ];

  for (const entry of seedData) {
    await prisma.entry.create({
      data: entry
    });
  }
  
  console.log('Database seeded successfully!');
  console.log('Demo credentials: demo@example.com / demo123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });