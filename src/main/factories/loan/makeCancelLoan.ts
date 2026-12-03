import { CancelLoanUseCase } from "../../../aplication/useCases/loan/cancelLoanUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeCancelLoan(){

    const loanRepository = new MysqlLoanRepository();

    const loanUseCase = new CancelLoanUseCase(loanRepository);

    return loanUseCase;
}