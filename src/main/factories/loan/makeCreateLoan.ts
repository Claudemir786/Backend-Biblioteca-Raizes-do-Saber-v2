import { CreateLoanUseCase } from "../../../aplication/useCases/loan/createLoanUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeCreateLoan(){

    const loanRepository = new MysqlLoanRepository();

    const loanUseCase = new CreateLoanUseCase(loanRepository);

    return loanUseCase;
}