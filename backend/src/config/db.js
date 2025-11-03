import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error("❌ MONGO_URI no definido en .env");
} else {
  mongoose.set("strictQuery", true);
  mongoose
    .connect(uri)
    .then(() => console.log("✅ Conectado a MongoDB Atlas"))
    .catch((err) => console.error("❌ Error MongoDB:", err.message));
}
