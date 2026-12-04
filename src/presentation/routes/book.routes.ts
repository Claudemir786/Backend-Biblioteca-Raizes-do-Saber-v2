import { Router } from "express";
import { BookController } from "../controllers/bookController.js";
import { authHeader } from "../middlewares/auth/auth.js";

const routeBook = Router();

const bookController = new BookController();

routeBook.get("/search/genre", authHeader, bookController.searchbyGenre);
routeBook.get("/search/title", authHeader, bookController.searchByTitle);
routeBook.post("/create", authHeader, bookController.createBook);
routeBook.delete("/delete",authHeader, bookController.deleteBook);
routeBook.put("/update", authHeader, bookController.updateBook);

export default routeBook;