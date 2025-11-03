import { Router } from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import { authRequired } from "../middlewares/auth.js";

const router = Router();

const sign = (u) =>
  jwt.sign(
    { id: u._id, role: u.role, email: u.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

router.post("/register", async (req, res) => {
  try {
    const { email, password, role = "usuario" } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "email y password requeridos" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email ya registrado" });

    const user = await User.create({ email, password, role });
    res.status(201).json({ user: { email: user.email, role: user.role } });
  } catch (e) {
    res.status(500).json({ message: "Error registrando usuario" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }
    res.json({
      token: sign(user),
      user: { email: user.email, role: user.role },
    });
  } catch {
    res.status(500).json({ message: "Error en login" });
  }
});

router.get("/me", authRequired, (req, res) => {
  res.json({
    user: { id: req.user.id, email: req.user.email, role: req.user.role },
  });
});

export default router;
