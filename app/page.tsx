import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
// import { adapter } from "next/dist/server/web/adapter";
const client = new PrismaClient({
  adapter: new PrismaPg(process.env["DATABASE_URL"]!)
});

async function getUserDetails() {
  try {
    const user = await client.user.findFirst({});
	  return {
      name: user?.username,
      password: user?.password
    }
  }  catch(e) {
    console.log(e);
  }
}

export default async function Home() {
  const userData = await getUserDetails();

  return (
    <div className="flex flex-col justify-center h-screen">
        <div className="flex justify-center">
            <div className="border p-8 rounded">
                <div>
                    Name: {userData?.name}
                </div>
                
                Password: {userData?.password}
            </div>
        </div>
    </div>
  );
}