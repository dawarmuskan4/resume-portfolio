"use server";

import prisma from "@/lib/prisma";

export async function updateProfile(formData: FormData) {

  const email = "dawarmuskan4@gmail.com";

  const firstName = formData.get("first-name") as string;
  const lastName = formData.get("last-name") as string;
  const introduction = formData.get("introduction") as string;
  const imageUrl = formData.get("image") as string;
  const fullName = `${firstName} ${lastName}`.trim();

  await prisma.user.upsert({
    where: { email },
    update: {
      name: fullName,
      introduction,
      image: imageUrl,
    },
    create: {
      email,
      name: fullName,
      introduction,
    },
  });

  // Optional: revalidate the path or return something
}
