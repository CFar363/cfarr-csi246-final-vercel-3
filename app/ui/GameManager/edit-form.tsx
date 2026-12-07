"use client";

import { Game } from "@/app/lib/definitions";
import {
  CheckIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserCircleIcon,
  ClipboardDocumentIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@/app/ui/button";
import Link from "next/link";
import { updateGame, State } from "@/app/lib/actions";
import { useActionState } from "react";

export default function EditGameForm({ game }: { game: Game }) {
  const initialState: State = { message: null, errors: {} };
  const updateGameWithId = updateGame.bind(null, game.id);
  const [state, formAction] = useActionState(updateGameWithId, initialState);

  return (
    <form action={formAction}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">
        {/* game Name */}
        <div className="mb-4">
          <input type="hidden" name="name" value={game.name} />
        </div>

        {/* genre */}
        <div className="mb-4">
          <label htmlFor="genre" className="mb-2 block text-sm font-medium">
            Choose genre
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="genre"
                name="genre"
                type="text"
                defaultValue={game.genre}
                placeholder="Enter genre"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <ClipboardDocumentIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>

        {/* publisher */}
        <div className="mb-4">
          <label htmlFor="publisher" className="mb-2 block text-sm font-medium">
            Choose publisher
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="publisher"
                name="publisher"
                type="text"
                defaultValue={game.publisher}
                placeholder="Enter publisher"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <ClipboardDocumentIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/GameManager"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancel
        </Link>
        <Button type="submit">Edit Game</Button>
      </div>
    </form>
  );
}
