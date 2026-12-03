import { LoanReturn } from "../../../domain/entities/LoanReturn.js";
import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";


export class HistoricLoanUserUseCase{

    constructor(
        private loanRepository:ILoanRepository
    ){};

    async historicByUser(userId:number):Promise<LoanReturn[]>{

        const loans = await this.loanRepository.historicLoanUser(userId);

        return loans;

    }
}