import { Router } from "express";
import { ContactMessage } from "../models/ContactMessage.js";

export const contactRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactRouter.post("/", async (req, res, next) => {
  try {
    const name = String(req.body?.name ?? "").trim();
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const message = String(req.body?.message ?? "").trim();

    if (!name || name.length > 120) {
      return res.status(400).json({ error: "Name is required (max 120 characters)." });
    }
    if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
      return res.status(400).json({ error: "A valid email is required." });
    }
    if (!message || message.length > 5000) {
      return res
        .status(400)
        .json({ error: "Message is required (max 5000 characters)." });
    }

    const doc = await ContactMessage.create({ name, email, message });
    res.status(201).json({
      ok: true,
      id: doc._id.toString(),
      createdAt: doc.createdAt.toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
