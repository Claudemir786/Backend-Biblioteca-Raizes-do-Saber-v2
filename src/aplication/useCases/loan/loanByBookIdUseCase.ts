import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";
import { LoanReturn } from "../../../domain/entities/LoanReturn.js";

export class LoanByBookIdUseCase{

    constructor(
        private loanRepository: ILoanRepository 
    ){}

    async getByBookId(id:number):Promise<LoanReturn[]>{

            const loans = await this.loanRepository.getLoanByBook(id);

            return loans;
            
    }
}