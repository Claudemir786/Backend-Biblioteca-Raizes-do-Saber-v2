import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";



export class ConfirmLoanUseCase{

    constructor(
        private loanRepository:ILoanRepository
    ){};

    async confirmLoan(idLoan:number):Promise<boolean>{
        
        const isConfirm = await this.loanRepository.confirmLoan(idLoan);

        return isConfirm;
    }
}