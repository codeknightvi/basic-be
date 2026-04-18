import { Router } from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
} from "../controller/book.controller.js";

const router = Router();

router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", createBook);

export default router;
