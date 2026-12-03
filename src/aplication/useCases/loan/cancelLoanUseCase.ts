import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";

export class CancelLoanUseCase{

    constructor(
        private loanRepository:ILoanRepository
    ){}

    async cancel(idLoan:number):Promise<boolean>{

        const isCancel = await this.loanRepository.cancelLoan(idLoan);

        return isCancel;
    }
}