import { defineConfig } from "drizzle-kit";
import { env } from "./src/config/env";
import "dotenv/config"

export default defineConfig({
	out: "./drizzle",
	schema: "./src/db/schema",
	dialect: "postgresql",
	dbCredentials: {
		url: process.env.DATABASE_URL!,
	},
});