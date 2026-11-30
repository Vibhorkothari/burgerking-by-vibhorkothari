import { Router } from "express";
import { MenuItem } from "../models/MenuItem.js";

export const menuRouter = Router();

menuRouter.get("/", async (_req, res, next) => {
  try {
    const items = await MenuItem.find({ active: true })
      .sort({ category: 1, sortOrder: 1, name: 1 })
      .lean();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});
