"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import postgres from "postgres";
import { redirect } from "next/navigation";

const sql = postgres(process.env.POSTGRES_URL!, { ssl: "require" });

const FormSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1, "name missing"),
  genre: z.string().trim().min(1, "genre missing"),
  publisher: z.string().trim().min(1, "publisher missing"),
});

export type State = {
  errors?: {
    name?: string[];
    genre?: string[];
    publisher?: string[];
  };
  message?: string | null;
};

const CreateGame = FormSchema.omit({ id: true });

export async function createGame(prevState: State, formData: FormData) {
  // Validate form fields using Zod
  const validatedFields = CreateGame.safeParse({
    name: formData.get("name"),
    genre: formData.get("genre"),
    publisher: formData.get("publisher"),
  });

  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Create Game.",
    };
  }

  // Prepare data for insertion into the database
  const { name, genre, publisher } = validatedFields.data;

  try {
    await sql`
      INSERT INTO games (name, genre, publisher)
      VALUES (${name}, ${genre}, ${publisher})
    `;
  } catch (error) {
    // If a database error occurs, return a more specific error.
    return {
      message: "Database Error: Failed to Create Game.",
    };
  }

  // Revalidate the cache for the gamemanager page and redirect the user.
  revalidatePath("/GameManager");
  redirect("/GameManager");
}

// Use Zod to update the expected types
const UpdateGame = FormSchema.omit({ id: true });

// ...

export async function updateGame(
  id: string,
  prevState: State,
  formData: FormData,
) {
  const validatedFields = UpdateGame.safeParse({
    name: formData.get("name"),
    genre: formData.get("genre"),
    publisher: formData.get("publisher"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Update Game.",
    };
  }

  const { name, genre, publisher } = validatedFields.data;

  try {
    await sql`
      UPDATE games
      SET name = ${name}, genre = ${genre}, publisher = ${publisher}
      WHERE id = ${id}
    `;
  } catch (error) {
    return { message: "Database Error: Failed to Update Game." };
  }

  revalidatePath("/GameManager");
  redirect("/GameManager");
}

export async function deleteGame(id: string) {
  await sql`DELETE FROM games WHERE id = ${id}`;
  //throw new Error("Failed to Delete Game");

  revalidatePath("/GameManager");
  redirect("/GameManager");
}
