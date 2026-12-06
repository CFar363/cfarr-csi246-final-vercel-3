import postgres from "postgres";
import { games } from "../lib/placeholder-data";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

async function seedGames() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

  await sql`
    CREATE TABLE IF NOT EXISTS games (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      genre VARCHAR(255) NOT NULL,
      publisher VARCHAR(255) NOT NULL
    );
  `;

  const insertedGames = await Promise.all(
    games.map(
      (games) => sql`
        INSERT INTO games (id, name, genre, publisher)
        VALUES (${games.id}, ${games.name}, ${games.genre}, ${games.publisher})
        ON CONFLICT (id) DO NOTHING;
      `,
    ),
  );

  return insertedGames;
}

export async function GET() {
  try {
    const result = await sql.begin((sql) => [seedGames()]);

    return Response.json({ message: "Database seeded successfully" });
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
