import type { Config } from "drizzle-kit";

export default {
  dialect: "turso",
  schema: "./src/lib/schema.ts",
  dbCredentials: {
    url: process.env.TURSO_CONNECTION_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  },
} satisfies Config;
