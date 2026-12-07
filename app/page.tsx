import { lusitana } from "@/app/ui/fonts";
import { Suspense } from "react";
import AllGames from "@/app/ui/gameslist";
import { fetchGames } from "./lib/data";

export const instant = false;

export default async function Home() {
  // const allGames = await fetchGames();
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<p>Loading games</p>}>
          <AllGames />
        </Suspense>
      </div>
    </main>
  );
}
