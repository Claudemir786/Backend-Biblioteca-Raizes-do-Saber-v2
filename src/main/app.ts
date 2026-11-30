import express from "express";
import routerUser from "../presentation/routes/user.routes.js";
import routeBook from "../presentation/routes/book.routes.js";
import routerCoverBook from "../presentation/routes/bookCover.routes.js";
import loanRouter from "../presentation/routes/loan.routes.js";

const app = express();

app.use(express.json());

app.use("/users", routerUser);
app.use("/book", routeBook);
app.use("/bookCover", routerCoverBook);
app.use("/loan", loanRouter);

export default app;