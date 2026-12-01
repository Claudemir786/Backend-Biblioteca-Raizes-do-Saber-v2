import { LoanByBookIdUseCase } from "../../../aplication/useCases/loan/loanByBookIdUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeLoanBookById(){

    const loanRepository = new MysqlLoanRepository();

    const loanUseCase = new LoanByBookIdUseCase(loanRepository);

    return loanUseCase;
}