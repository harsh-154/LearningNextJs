import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

// export async function POST(request: NextRequest) {
//   const { username, password } = await request.json();
//   return Response.json({ username, password });
// } 

export async function POST(req: NextRequest) {
  const body = await req.json();
  // should add zod validation here
  const user = await prisma.user.create({
      data: {
          username: body.username,
          password: body.password
      }
  });

  console.log(user.id);

  return Response.json({ message: "Signed up" });
}
export async function GET() {
  const user = await prisma.user.findFirst({});
  return Response.json({ name: user?.username, password: user?.password })
}