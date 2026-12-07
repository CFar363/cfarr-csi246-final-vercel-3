"use client";
//get the session, signin and signout
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export default function NavBar() {
  const { data: session } = useSession();
  console.log(session);
  return (
    <nav className="flex justify-between p-4">
      <h1>Gaming Store</h1>
      <Link href="/">Home</Link>
      <Link href="/Account">Account</Link>
      <Link href="/funny">Funny GIF</Link>
      <Link href="/GameManager">Game Manager</Link>
      {session ? (
        <button onClick={() => signOut()}>Sign Out {session.user?.name}</button>
      ) : (
        <button onClick={() => signIn()}>Sign In</button>
      )}
    </nav>
  );
}
