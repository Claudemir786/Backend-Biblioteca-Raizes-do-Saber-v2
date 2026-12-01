import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";
import { LoanReturn } from "../../../domain/entities/LoanReturn.js"; 

export class loanPCUseCase{

    constructor(
        private loanRepository: ILoanRepository
    ){}

     async pendingConfirmed():Promise<LoanReturn[]>{

            const result = await this.loanRepository.loanPendingAndConfirmed();

            return result;            
       
     }
}