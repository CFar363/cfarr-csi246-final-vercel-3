import Form from "@/app/ui/GameManager/edit-form";
import Breadcrumbs from "@/app/ui/GameManager/breadcrumbs";
import { fetchGameById, fetchGames } from "@/app/lib/data";
import { notFound } from "next/navigation";
import { Metadata } from "next";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Edit Game",
};

export default async function Page(props: { params: Promise<{ id: string }> }) {
  //get the session
  //this can be used in any server component
  const session = await getServerSession();
  if (!session) {
    redirect("/api/auth/signin");
  }
  //boot unauthorized dweebs to the street

  const params = await props.params;
  const id = params.id;
  const [game] = await Promise.all([fetchGameById(id), fetchGames()]);

  if (!game) {
    notFound();
  }

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: "Games", href: "/GameManager" },
          {
            label: "Edit Game",
            href: `/GameManager/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form game={game} />
      {/* <Form key={`${game.name}|${game.genre}|${game.publisher}`} game={game} /> */}
    </main>
  );
}
