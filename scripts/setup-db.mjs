// Creates the leads table. Run once: DATABASE_URL=... npm run db:setup
// (The site also creates the table automatically on the first enquiry.)
import postgres from "postgres";
import { readFileSync } from "node:fs";

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL first.");
  process.exit(1);
}
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", max: 1 });
await sql.unsafe(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
console.log("leads table is ready");
await sql.end();
