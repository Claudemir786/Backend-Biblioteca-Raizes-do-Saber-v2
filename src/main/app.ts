import express from "express";
import cors from 'cors'
import routerUser from "../presentation/routes/user.routes.js";
import routeBook from "../presentation/routes/book.routes.js";
import routerCoverBook from "../presentation/routes/bookCover.routes.js";
import loanRouter from "../presentation/routes/loan.routes.js";

const app = express();
app.use(cors({
     origin: "http://localhost:5173"
}))
app.use(express.json());

app.use("/users", routerUser);
app.use("/book", routeBook);
app.use("/bookCover", routerCoverBook);
app.use("/loan", loanRouter);

export default app;