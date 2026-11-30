import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";
import { RLoanPendingAndConfirmed } from "../../../infrastructure/repositories/MysqlLoanRepository.js";

export class loanPCUseCase{

    constructor(
        private loanRepository: ILoanRepository
    ){}

     async pendingConfirmed():Promise<null | RLoanPendingAndConfirmed[]>{

        try {

            const result = await this.loanRepository.loanPendingAndConfirmed();

            if(!result)throw new Error("dados não encontrados");

            console.log("Dados retornados!!");
            return result;
            
        } catch (error) {
            console.error("Erro userCase: ", error);
            return null;
        }
     }
}