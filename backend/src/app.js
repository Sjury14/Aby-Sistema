import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

// CORS (permite también 127.0.0.1:8080 por si usas http-server)
const origins = [
  process.env.CORS_ORIGIN,
  "http://localhost:8080",
  "http://127.0.0.1:8080",
].filter(Boolean);

app.use(helmet());
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

// Rate limit para /api/auth
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use("/api/auth", authLimiter);

// Rutas
app.get("/api/health", (_req, res) =>
  res.json({ ok: true, env: process.env.NODE_ENV || "desarrollo" })
);

// ⬇️ Aquí montamos las rutas de autenticación
app.use("/api/auth", authRoutes);

export default app;
