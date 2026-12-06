import { lusitana } from "@/app/ui/fonts";
import Pagination from "@/app/ui/pagination";
import { Suspense } from "react";
import Search from "@/app/ui/search";

import AllGames from "@/app/ui/gameslist";
import { fetchGames } from "./lib/data";
import { fetchGamesPages } from "./lib/data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Games",
};

export const instant = false;

export default async function Home(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const allGames = await fetchGames();
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchGamesPages(query);
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Games</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search games..." />
      </div>
      <Suspense key={query + currentPage}>
        <AllGames />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}
