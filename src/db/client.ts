import { createPool } from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const pool = createPool(requireEnv("DATABASE_URL"));
export const db = drizzle(pool);

