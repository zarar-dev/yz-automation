import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "../shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Please add it to your environment variables.");
}

export const client = postgres(process.env.DATABASE_URL);
export const db = drizzle(client, { schema });
