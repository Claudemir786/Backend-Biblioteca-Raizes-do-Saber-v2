import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";
import { LoanReturn } from "../../../domain/entities/LoanReturn.js"; 

export class LoanUserUseCase{

    constructor(
        private loanRepository: ILoanRepository
    ){}

    async getLoansUser(userId:number):Promise<null | LoanReturn[]>{

            const result = await this.loanRepository.getLoanByUser(userId)
            return result;

    }
}