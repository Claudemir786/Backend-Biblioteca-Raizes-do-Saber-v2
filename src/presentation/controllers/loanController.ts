import { Request, Response } from "express";
import makeReturnPendingConfirmed from "../../main/factories/loan/makeReturnPendingConfirmed.js";
import makeLoanUser from "../../main/factories/loan/makeLoanUser.js";


export class LoanController{

   async getPendingConfirmed(req:Request, res:Response):Promise<Response>{
        try {

            const useCase = makeReturnPendingConfirmed();
            const result = await useCase.pendingConfirmed();

            if(!result)throw new Error("Erro ao buscar dados");

            return res.status(200).json({success:true, loans:result});
            
        } catch (error) {
            console.error("Erro controller: ", error);
            return res.status(400).json({success:false, message:"Não foi possível retornar dados de empréstimos"});
        }

    }

    async getLoanByUserId(req:Request<{},{},{},{userId:number}>, res:Response):Promise<Response>{
        try {

            const {userId} = req.query;
            if(!userId){
                return res.status(401).json({success:false, message:"Dados enviados incorretamente"});
            }
            const loanUseCase = makeLoanUser();
            const loans = await loanUseCase.getLoansUser(userId);

            if(!loans)throw new Error("Falha ao retornar dados de empréstimos");

            console.log("Dados retornados com sucesso!");
            return res.status(200).json({success:true, loans:loans});
            
        } catch (error) {
            console.error("Error: ", error);
            return res.status(400).json({success:false, message:"Nâo foi possível retornar dados de empréstimos do usuário"});
        }
    }
}