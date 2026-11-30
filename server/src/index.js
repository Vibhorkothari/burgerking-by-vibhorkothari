import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDb } from "./db.js";
import { menuRouter } from "./routes/menu.js";
import { spicesRouter } from "./routes/spices.js";
import { contactRouter } from "./routes/contact.js";
import { ordersRouter } from "./routes/orders.js";

const app = express();
const port = Number(process.env.PORT) || 4000;
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";

app.use(
  cors({
    origin: [frontendUrl, "http://127.0.0.1:3000"],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json({ limit: "64kb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "burgers-api" });
});

app.use("/menu", menuRouter);
app.use("/spices", spicesRouter);
app.use("/contact", contactRouter);
app.use("/orders", ordersRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

async function main() {
  await connectDb();
  app.listen(port, () => {
    console.log(`burgers-api listening on http://127.0.0.1:${port}`);
    console.log(`CORS allowed for: ${frontendUrl}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
