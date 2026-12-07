import Form from "@/app/ui/GameManager/create-form";
import Breadcrumbs from "@/app/ui/GameManager/breadcrumbs";
import { fetchGames } from "@/app/lib/data";
import { Metadata } from "next";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Create Game",
};

export default async function Page() {
  const game = await fetchGames();

  //get the session
  //this can be used in any server component
  const session = await getServerSession();
  if (!session) {
    redirect("/api/auth/signin");
  }
  //boot unauthorized dweebs to the street

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: "Games", href: "/GameManager" },
          {
            label: "Edit Game",
            href: `/GameManager/create`,
            active: true,
          },
        ]}
      />
      <Form game={game} />
    </main>
  );
}
