import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({ origin: ["http://localhost:5174"], credentials: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

const MONGO_URI = process.env.MONGO_URI;
if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("MongoDB conectado"))
    .catch((err) => console.error("Error MongoDB:", err.message));
} else {
  console.log("MONGO_URI no definido. Iniciando sin DB.");
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "aby-ph-backend",
    env: process.env.NODE_ENV || "dev",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Backend escuchando en http://localhost:${PORT}`)
);
