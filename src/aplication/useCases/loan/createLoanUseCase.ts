import { Loan } from "../../../domain/entities/Loan.js";
import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";

export class CreateLoanUseCase{

    constructor(
        private loanrepository:ILoanRepository
    ){}

    async create(loan:Loan):Promise<boolean>{

        const result = await this.loanrepository.createLoan(loan);

        return result;
    }
}