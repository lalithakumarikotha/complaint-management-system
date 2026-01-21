import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Lalli2485",
  database: "complaint_db"
});

export const db = drizzle(pool);
