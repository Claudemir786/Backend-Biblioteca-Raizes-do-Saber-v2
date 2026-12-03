import { ConfirmLoanUseCase } from "../../../aplication/useCases/loan/confirmLoanUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeConfirmLoan(){

    const loanRepository = new MysqlLoanRepository();

    const loanUseCase = new ConfirmLoanUseCase(loanRepository);

    return loanUseCase;
}