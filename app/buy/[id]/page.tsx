import { fetchGameById } from "@/app/lib/data";
import { notFound } from "next/navigation";
import { lusitana } from "@/app/ui/fonts";
import Link from "next/link";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function PurchasePage(props: {
  params: Promise<{ id: string }>;
}) {
  //get the session
  //this can be used in any server component
  const session = await getServerSession();
  if (!session) {
    redirect("/api/auth/signin");
  }
  //boot unauthorized dweebs to the street

  const params = await props.params;
  const id = params.id;
  const [game] = await Promise.all([fetchGameById(id)]);

  if (!game) {
    notFound();
  }

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        You purchased ${game.name}
      </h1>
      <div className="flex items-center">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold md:text-base">
            {game.name}
          </p>
          <p className="hidden text-sm text-gray-500 sm:block">{game.genre}</p>
          <p className="hidden text-sm text-gray-500 sm:block">
            {game.publisher}
          </p>
        </div>
      </div>
    </main>
  );
}
