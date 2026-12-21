import { CreateLoanUseCase } from "../../../aplication/useCases/loan/createLoanUseCase.js";
import { MysqlBookRepositories } from "../../../infrastructure/repositories/MysqlBookRepository.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeCreateLoan(){

    const loanRepository = new MysqlLoanRepository();
    const bookRepository = new MysqlBookRepositories()

    const loanUseCase = new CreateLoanUseCase(loanRepository, bookRepository);

    return loanUseCase;
}