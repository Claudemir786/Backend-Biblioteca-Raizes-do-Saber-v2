import { Router } from "express";
import { SearchBookCoverController } from "../controllers/searchBookCoverController.js";
import { authHeader } from "../middlewares/auth/auth.js";

const routerCoverBook = Router();

const bookCoverController = new SearchBookCoverController();


routerCoverBook.get("/search", authHeader, bookCoverController.search);

export default routerCoverBook;