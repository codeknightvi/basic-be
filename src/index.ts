import express from "express";

import bookRouter from "./routes/book.route.js";
import authorRouter from "./routes/author.route.js";

import { APIResponse } from "./types/api.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "testo" });
});

app.use("/books", bookRouter);
app.use("/authors", authorRouter);

app.use((req, res) => {
  const response: APIResponse = {
    status: "failed",
    message: `Route ${req.method} ${req.originalUrl} not found`,
    data: null,
  };

  res.status(404).json(response);
});
app.listen(port, () => {
  console.log("Server running on http://localhost:3000");
});
