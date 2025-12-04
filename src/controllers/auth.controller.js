import { authService } from "../services/auth.service.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT Secret is missing");
const JWT_EXPIRES = process.env.JWT_EXPIRES || "86400";

export const authController = {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res
          .status(400)
          .json({ error: "name, email and password are required" });
      }
      const user = await authService.register({ name, email, password });
      if (!user) return res.status(401).json({ error: "invalid credentials" });

      const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: Number(JWT_EXPIRES),
      });

      res.status(201).json({ token, user });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password)
        return res.status(400).json({ error: "email and password required" });

      const user = await authService.validateUser(email, password);
      if (!user) return res.status(401).json({ error: "invalid credentials" });

      const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: Number(JWT_EXPIRES),
      });

      res.json({ token, user });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async me(req, res) {
    // req.user debe llenarse por auth middleware
    const u = req.user;
    if (!u) return res.status(401).json({ error: "Not authenticated" });
    res.json(u);
  },
};
