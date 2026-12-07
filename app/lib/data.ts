import postgres from "postgres";
import { Game } from "./definitions";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

export async function fetchGames() {
  try {
    const games = await sql<Game[]>`
      SELECT
        id,
        name,
        genre,
        publisher
      FROM games
      ORDER BY name ASC
    `;

    return games;
  } catch (err) {
    console.error("Database Error:", err);
    throw new Error("Failed to fetch all games.");
  }
}

const ITEMS_PER_PAGE = 6;

export async function fetchGamesPages(query: string) {
  try {
    const data = await sql`SELECT COUNT(*)
    FROM games
    WHERE
      games.name ILIKE ${`%${query}%`} OR
      games.genre ILIKE ${`%${query}%`} OR
      games.publisher ILIKE ${`%${query}%`}

  `;

    const totalPages = Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch total number of Games.");
  }
}

export async function fetchFilteredGames(query: string, currentPage: number) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const games = await sql<Game[]>`
      SELECT
        games.id,
        games.name,
        games.genre,
        games.publisher
      FROM games
      WHERE
        games.name ILIKE ${`%${query}%`} OR
        games.genre ILIKE ${`%${query}%`} OR
        games.publisher ILIKE ${`%${query}%`}
      ORDER BY games.name ASC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;

    return games;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch games.");
  }
}

export async function fetchGameById(id: string) {
  try {
    const data = await sql<Game[]>`
      SELECT
        games.id,
        games.name,
        games.genre,
        games.publisher
      FROM games
      WHERE games.id = ${id};
    `;

    return data[0];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch game.");
  }
}
