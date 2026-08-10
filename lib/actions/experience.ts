import prisma from "@/lib/prisma";

// lib/actions/experience.ts
export async function addExperience({
  name,
  position,
  startDate,
  endDate,
  description,
  techIds,
  userId,
}: {
  name: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  techIds: number[];
  userId: number;
}) {
  return await prisma.experience.create({
    data: {
      name,
      position,
      startDate,
      endDate,
      description,
      techList: {
        connect: techIds.map((id) => ({ id })),
      },
      users: {
        connect: { id: userId },
      },
    },
  });
}
