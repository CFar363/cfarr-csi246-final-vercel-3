import Pagination from "@/app/ui/pagination";
import Search from "@/app/ui/search";
import Table from "@/app/ui/GameManager/table";
import { CreateGame } from "@/app/ui/GameManager/buttons";
import { lusitana } from "@/app/ui/fonts";
import { GamesTableSkeleton } from "@/app/ui/skeletons";
import { Suspense } from "react";
import { fetchGamesPages } from "@/app/lib/data";
import { Metadata } from "next";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Games",
};

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  //get the session
  //this can be used in any server component
  const session = await getServerSession();
  if (!session) {
    redirect("/api/auth/signin");
  }

  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchGamesPages(query);

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Edit Games</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search games..." />
        <CreateGame />
      </div>
      <Suspense key={query + currentPage} fallback={<GamesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}
