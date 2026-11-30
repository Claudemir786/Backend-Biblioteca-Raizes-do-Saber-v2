import { loanPCUseCase } from "../../../aplication/useCases/loan/loanPendingConfirmedUseCase.js";
import { MysqlLoanRepository } from "../../../infrastructure/repositories/MysqlLoanRepository.js";


export default function makeReturnPendingConfirmed(){

    const loanRepositores = new MysqlLoanRepository();

    const loanUseCase = new loanPCUseCase(loanRepositores);

    return loanUseCase;
    
}