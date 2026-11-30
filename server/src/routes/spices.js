import { Router } from "express";
import { SpiceItem } from "../models/SpiceItem.js";

export const spicesRouter = Router();

spicesRouter.get("/", async (_req, res, next) => {
  try {
    const items = await SpiceItem.find({ active: true })
      .sort({ sortOrder: 1, name: 1 })
      .lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});
