import { prisma } from "@/lib/prisma";

async function getUserDetails() {
  try {
    const user = await prisma.user.findFirst({});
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