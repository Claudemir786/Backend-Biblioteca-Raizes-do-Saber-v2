import { HistoricLoanUserUseCase } from "../../../aplication/useCases/loan/historicLoanUserUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeHistoricUser(){

    const loanRepository = new MysqlLoanRepository();
    const loanUseCase = new HistoricLoanUserUseCase(loanRepository);

    return loanUseCase;

}