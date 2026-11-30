import { Router } from "express";
import { LoanController } from "../controllers/loanController.js";

const loanRouter = Router();

const loanController = new LoanController();

loanRouter.get("/status", loanController.getPendingConfirmed);
loanRouter.get("/user", loanController.getLoanByUserId);


export default loanRouter;