import mongoose from "mongoose";

const spiceItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    heatLevel: { type: Number, required: true, min: 1, max: 5 },
    priceCents: { type: Number, required: true, min: 0 },
    sortOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

spiceItemSchema.index({ sortOrder: 1, name: 1 });

export const SpiceItem =
  mongoose.models.SpiceItem || mongoose.model("SpiceItem", spiceItemSchema);
