import "dotenv/config";
import pg from "pg";

const { Client } = pg;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

try {
  console.log("Connecting to Supabase...");

  await client.connect();

  const result = await client.query(
    "SELECT current_database() AS db, NOW() AS time"
  );

  console.log("✅ Supabase PostgreSQL connected!");
  console.log("Database:", result.rows[0].db);
  console.log("Server time:", result.rows[0].time);

  await client.end();
} catch (error) {
  console.log("❌ PostgreSQL connection failed");
  console.log("Name:", error?.name);
  console.log("Code:", error?.code);
  console.log("Message:", error?.message);
  console.log("Detail:", error?.detail || "none");
  process.exit(1);
}
