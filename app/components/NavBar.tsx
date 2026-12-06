"use client";
//get the session, signin and signout
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export default function NavBar() {
  const { data: session } = useSession();
  console.log(session);
  return (
    <nav className="flex justify-between p-4">
      <h1>Session expires {session?.expires}</h1>
      <Link href="/">Home</Link>
      <Link href="/user">User Info</Link>
      <Link href="/funny">Funny GIF</Link>
      {session ? (
        <button onClick={() => signOut()}>Sign Out {session.user?.name}</button>
      ) : (
        <button onClick={() => signIn()}>Sign In</button>
      )}
    </nav>
  );
}
