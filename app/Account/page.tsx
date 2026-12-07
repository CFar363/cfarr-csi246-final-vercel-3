"use client";
//import { getToken } from "next-auth/jwt";
//to access the session in a client component we use useSession
import { useSession } from "next-auth/react";
//we can also redirect to a different page if the user is not signed in
import { redirect } from "next/navigation";
import { lusitana } from "@/app/ui/fonts";

export default function UserInfo() {
  const { data: session } = useSession();
  if (!session) {
    redirect("/api/auth/signin");
  }

  const user = session?.user;
  return (
    <div>
      <h1 className={`${lusitana.className} text-2xl`}>Account Details</h1>
      <h2 className="text-3xl">Signed in as {user?.name}</h2>
    </div>
  );
}
