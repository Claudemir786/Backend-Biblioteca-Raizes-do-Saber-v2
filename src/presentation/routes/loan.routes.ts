import { Router } from "express";
import { LoanController } from "../controllers/loanController.js";

const loanRouter = Router();

const loanController = new LoanController();

loanRouter.get("/status", loanController.getPendingConfirmed);
loanRouter.get("/user", loanController.getLoanByUserId);
loanRouter.get("/book/id", loanController.getLoanByBookId);
loanRouter.post("/create", loanController.createLoan);


export default loanRouter;