import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import {ENV} from "../config/env";

if (!ENV.DB_URL) {
    throw new Error("DB_URL is not set in enviroment variables");
}
const pool = new Pool({ connectionString: ENV.DB_URL });
pool.on("connect", () => {
console.log("Databse conncte successufly");
})


// log when error occures
pool.on("error", (err: Error) => {
    console.error("Database pool error:", err);
});

export const db = drizzle({ client: pool, schema});

