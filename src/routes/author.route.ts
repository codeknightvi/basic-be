import { Router } from "express";
import {
  createAuthor,
  getAllAuthor,
  getAuthorByCountry,
  getAuthorById,
} from "../controller/author.controller.js";

const router = Router();

router.get("/", getAllAuthor);
router.get("/search", getAuthorByCountry);
router.get("/:id", getAuthorById);
router.post("/", createAuthor);

export default router;
