import { LoanUserUseCase } from "../../../aplication/useCases/loan/loanUserUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeLoanUser(){

    const loanRepository = new MysqlLoanRepository();

    const useCase = new LoanUserUseCase(loanRepository);

    return useCase;

}