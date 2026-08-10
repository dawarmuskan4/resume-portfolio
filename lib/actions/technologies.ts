// lib/actions/technologies.ts
import prisma from '@/lib/prisma';

export async function getTechnologies() {
  return await prisma.techList.findMany({
    orderBy: { name: 'asc' },
  });
}

export async function addTechnology(name: string) {
  const existing = await prisma.techList.findFirst({
    where: { name: { equals: name, mode: 'insensitive' } },
  });
  if (existing) return existing;

  return await prisma.techList.create({
    data: {
      name,
      image: '', // Optional: update later
      type: 'tech',
    },
  });
}
