import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import workspaceRoutes from "./routes/workspace.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "API running" });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/notebookhub";

app.use("/api/workspaces", workspaceRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http:localhost:${PORT}`);
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });