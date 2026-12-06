//in react Server Components we use getServerSession to get the session
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const instant = false;

export default async function Funny() {
  //get the session
  //this can be used in any server component
  const session = await getServerSession();
  if (!session) {
    redirect("/api/auth/signin");
  }
  const user = session?.user;
  return (
    <div>
      <h1>Server component</h1>
      <h2 className="text-3xl">Hello {user?.name}</h2>
      <h3>Parrot dance party.</h3>
      <img src="/parrot_dance.gif" alt="Parrot dance" width="400" />
    </div>
  );
}
