import { Router } from "express";
import { Order } from "../models/Order.js";

export const ordersRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CURRENCY_FOR = {
  Berlin: "EUR",
  London: "GBP",
  "New York": "USD",
  Sydney: "AUD",
  Tokyo: "JPY",
  India: "INR",
};

ordersRouter.post("/", async (req, res, next) => {
  try {
    const name = String(req.body?.name ?? "").trim();
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const location = String(req.body?.location ?? "").trim();
    const currency = String(req.body?.currency ?? "").trim().toUpperCase();
    const notes = String(req.body?.notes ?? "").trim();
    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];

    if (!name || name.length > 120) {
      return res.status(400).json({ error: "Name is required (max 120 characters)." });
    }
    if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
      return res.status(400).json({ error: "A valid email is required." });
    }
    if (!CURRENCY_FOR[location]) {
      return res.status(400).json({ error: "Choose a pickup city." });
    }
    if (CURRENCY_FOR[location] !== currency) {
      return res.status(400).json({ error: "Currency does not match the pickup city." });
    }
    if (notes.length > 500) {
      return res.status(400).json({ error: "Notes must be 500 characters or fewer." });
    }
    if (!rawItems.length || rawItems.length > 30) {
      return res.status(400).json({ error: "Add at least one item to the tray." });
    }

    const items = [];
    for (const raw of rawItems) {
      const itemName = String(raw?.name ?? "").trim();
      const priceCents = Number(raw?.priceCents);
      const qty = Number(raw?.qty);
      if (!itemName || itemName.length > 120 || !Number.isInteger(priceCents) || priceCents < 0) {
        return res.status(400).json({ error: "Each item needs a name and a price." });
      }
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        return res.status(400).json({ error: "Quantity must be between 1 and 20." });
      }
      items.push({ name: itemName, priceCents, qty });
    }

    const totalCents = items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
    const doc = await Order.create({
      name,
      email,
      location,
      notes,
      items,
      totalCents,
      currency,
    });

    res.status(201).json({
      ok: true,
      id: doc._id.toString(),
      totalCents,
      currency,
      location,
      createdAt: doc.createdAt.toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
