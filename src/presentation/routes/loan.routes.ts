import { Router } from "express";
import { LoanController } from "../controllers/loanController.js";
import { authHeader } from "../middlewares/auth/auth.js";

const loanRouter = Router();

const loanController = new LoanController();

loanRouter.get("/status", authHeader, loanController.getPendingConfirmed);
loanRouter.post("/user", authHeader, loanController.getLoanByUserId);
loanRouter.post("/book/id",authHeader, loanController.getLoanByBookId);
loanRouter.post("/create",authHeader, loanController.createLoan);
loanRouter.put("/confirm",authHeader, loanController.confirmLoan);
loanRouter.put("/cancel",authHeader, loanController.cancelLoan);
loanRouter.post("/historic/user/confirmed",authHeader, loanController.historicLoanUserConfirmed);

export default loanRouter;