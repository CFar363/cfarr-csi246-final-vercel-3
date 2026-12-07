import clsx from "clsx";
import { connection } from "next/server";
import { lusitana } from "@/app/ui/fonts";
import { fetchGames } from "@/app/lib/data";
import { Button } from "@/app/ui/button";
export default async function AllGames() {
  await connection();

  const allGames = await fetchGames();

  return (
    <div className="flex w-full flex-col md:col-span-4">
      <h2 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        All Games
      </h2>
      <div className="flex grow flex-col justify-between rounded-xl bg-gray-50 p-4">
        <div className="bg-white px-6">
          {allGames.map((game, i) => {
            return (
              <div
                key={game.id}
                className={clsx(
                  "flex flex-row items-center justify-between py-4",
                  {
                    "border-t": i !== 0,
                  },
                )}
              >
                <div className="flex items-center">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold md:text-base">
                      {game.name}
                    </p>
                    <p className="hidden text-sm text-gray-500 sm:block">
                      {game.genre}
                    </p>
                    <p className="hidden text-sm text-gray-500 sm:block">
                      {game.publisher}
                    </p>
                  </div>
                  <p>
                    <Button type="submit" className="shrink-0">
                      Purchase
                    </Button>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
