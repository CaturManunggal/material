import { db } from "@/lib/database";
import { sql } from "drizzle-orm";

// await db
//   .execute(sql`DROP SCHEMA public CASCADE; CREATE SCHEMA public;`)
//   .then(() => {
//     console.log("Database reset");
//     process.exit(0);
//   });