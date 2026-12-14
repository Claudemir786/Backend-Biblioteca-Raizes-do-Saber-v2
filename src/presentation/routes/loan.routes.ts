import { Router } from "express";
import { LoanController } from "../controllers/loanController.js";
import { authHeader } from "../middlewares/auth/auth.js";

const loanRouter = Router();

const loanController = new LoanController();

loanRouter.get("/status", loanController.getPendingConfirmed);
loanRouter.post("/user", loanController.getLoanByUserId);
loanRouter.post("/book/id",loanController.getLoanByBookId);
loanRouter.post("/create",loanController.createLoan);
loanRouter.put("/confirm",loanController.confirmLoan);
loanRouter.put("/cancel",loanController.cancelLoan);
loanRouter.post("/historic/user/confirmed",loanController.historicLoanUserConfirmed);

export default loanRouter;