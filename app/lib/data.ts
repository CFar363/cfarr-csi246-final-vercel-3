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
