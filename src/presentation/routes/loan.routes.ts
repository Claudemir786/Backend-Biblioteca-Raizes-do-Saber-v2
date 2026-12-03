import { Router } from "express";
import { LoanController } from "../controllers/loanController.js";

const loanRouter = Router();

const loanController = new LoanController();

loanRouter.get("/status", loanController.getPendingConfirmed);
loanRouter.get("/user", loanController.getLoanByUserId);
loanRouter.get("/book/id", loanController.getLoanByBookId);
loanRouter.post("/create", loanController.createLoan);
loanRouter.put("/confirm", loanController.confirmLoan);
loanRouter.put("/cancel", loanController.cancelLoan);
loanRouter.get("/historic/user/confirmed", loanController.historicLoanUserConfirmed);

export default loanRouter;