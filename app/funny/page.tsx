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

  return (
    <div>
      <img src="/parrot_dance.gif" alt="Parrot dance" width="400" />
    </div>
  );
}
