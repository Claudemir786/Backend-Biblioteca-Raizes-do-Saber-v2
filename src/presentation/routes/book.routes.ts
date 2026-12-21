import { Router } from "express";
import { BookController } from "../controllers/bookController.js";
import { authHeader } from "../middlewares/auth/auth.js";

const routeBook = Router();

const bookController = new BookController();

routeBook.get("/search/genre", bookController.searchbyGenre);
routeBook.get("/search/title", bookController.searchByTitle);
routeBook.post("/create", bookController.createBook);
routeBook.delete("/delete",bookController.deleteBook);
routeBook.put("/update",bookController.updateBook);
routeBook.get("/books", bookController.getBooks)

export default routeBook;