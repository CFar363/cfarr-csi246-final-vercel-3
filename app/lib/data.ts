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
    JOIN customers ON invoices.customer_id = customers.id
    WHERE
      customers.name ILIKE ${`%${query}%`} OR
      customers.email ILIKE ${`%${query}%`} OR
      invoices.amount::text ILIKE ${`%${query}%`} OR
      invoices.date::text ILIKE ${`%${query}%`} OR
      invoices.status ILIKE ${`%${query}%`}
  `;

    const totalPages = Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch total number of invoices.");
  }
}
