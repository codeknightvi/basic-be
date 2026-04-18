import { Router } from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
  getBooksByAuthorId,
} from "../controller/book.controller.js";

const router = Router();

router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.get("/author/:author_id", getBooksByAuthorId);
router.post("/", createBook);

export default router;
