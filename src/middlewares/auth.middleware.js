import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT Secret is missing");

export async function authMiddleware(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer "))
      return res.status(401).json({ error: "No token" });
    const token = auth.split(" ")[1];
    const payload = jwt.verify(token, JWT_SECRET);
    if (!payload || !payload.sub)
      return res.status(401).json({ error: "Invalid token" });
    const user = await prisma.user.findUnique({
      where: { id: Number(payload.sub) },
    });
    if (!user) return res.status(401).json({ error: "User not found" });

    // USER (remove password)
    const { password, ...safe } = user;
    req.user = safe;
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ error: err.name || "Invalid token" });
  }
}
