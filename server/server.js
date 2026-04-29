import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mysql from "mysql2/promise";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.resolve(__dirname, "..", "web");

app.use(cors());
app.use(express.static(webDir));

function getDatabaseConfig() {
  const databaseUrl = process.env.DATABASE_URL;

  if (databaseUrl) {
    const url = new URL(databaseUrl);
    return {
      host: url.hostname,
      port: Number(url.port || 3306),
      user: decodeURIComponent(url.username || ""),
      password: decodeURIComponent(url.password || ""),
      database: url.pathname.replace(/^\//, ""),
      ssl:
        process.env.DB_SSL === "true" || url.searchParams.get("ssl") === "true"
          ? { rejectUnauthorized: false }
          : undefined
    };
  }

  return {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "SOCIALLYTICS_BI"
  };
}

const pool = mysql.createPool({
  ...getDatabaseConfig(),
  connectionLimit: 5
});

app.get("/api/interactions", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
        Periode,
        NomAnnonceur,
        NomPub,
        CategorieContenu,
        NomCreateur,
        TypeAction,
        ProfilMembre,
        Pays,
        Ville,
        TempsVisionnage,
        Revenu
      FROM VW_INTERACTIONS_ENRICHED`
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      error: "failed_to_fetch",
      message: error.message
    });
  }
});

const port = Number(process.env.PORT || 5175);
const host = process.env.HOST || "0.0.0.0";

app.listen(port, host, () => {
  console.log(`Sociallytics BI server running on http://localhost:${port} (bind: ${host})`);
});
