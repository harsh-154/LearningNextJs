"use server";

import { prisma } from "@/lib/prisma";

export async function signup(username: string, password: string) {
  const user = await prisma.user.create({
    data: {
      username,
      password,
    },
  });

  console.log(user.id);
  return "Signed up!";
}
