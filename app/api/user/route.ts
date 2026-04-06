import { NextRequest,NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
const client=new PrismaClient({
  adapter: new PrismaPg(process.env["DATABASE_URL"]!)
})

// export async function POST(request: NextRequest) {
//   const { username, password } = await request.json();
//   return Response.json({ username, password });
// } 

export async function POST(req: NextRequest) {
  const body = await req.json();
  // should add zod validation here
  const user = await client.user.create({
      data: {
          username: body.username,
          password: body.password
      }
  });

  console.log(user.id);

  return Response.json({ message: "Signed up" });
}
export async function GET() {
  const user = await client.user.findFirst({});
  return Response.json({ name: user?.username, password: user?.password })
}