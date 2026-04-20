import express from "express";

import bookRouter from "./routes/book.route.js";
import authorRouter from "./routes/author.route.js";

import { APIResponse } from "./types/api.js";
import config from "./config/config.js";

const app = express();
const port = config.port;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "main api" });
});

app.use("/books", bookRouter);
app.use("/authors", authorRouter);

app.use((req, res) => {
  const response: APIResponse = {
    status: "failed",
    message: `Route ${req.method} ${req.originalUrl} not found`,
    data: undefined,
  };

  res.status(404).json(response);
});
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
