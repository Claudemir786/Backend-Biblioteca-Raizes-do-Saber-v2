import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";
import { UserLoanActive } from "../../../infrastructure/repositories/MysqlLoanRepository.js";

export class LoanUserUseCase{

    constructor(
        private loanRepository: ILoanRepository
    ){}

    async getLoansUser(userId:number):Promise<null | UserLoanActive[]>{

        try {

            const result = await this.loanRepository.getLoanByUser(userId)
            if(!result)throw new Error("Falha ao retornar dados");

            return result;
            
        } catch (error) {
            console.error("Erro useCase: ", error);
            return null
        }

    }
}