import { Request, Response } from "express";
import makeReturnPendingConfirmed from "../../main/factories/loan/makeReturnPendingConfirmed.js";
import makeLoanUser from "../../main/factories/loan/makeLoanUser.js";
import makeLoanBookById from "../../main/factories/loan/makeLoanBookById.js";
import { Loan } from "../../domain/entities/Loan.js";
import makeCreateLoan from "../../main/factories/loan/makeCreateLoan.js";
import makeConfirmLoan from "../../main/factories/loan/makeConfirmLoan.js";
import makeCancelLoan from "../../main/factories/loan/makeCancelLoan.js";
import makeHistoricUser from "../../main/factories/loan/makeHistoricUser.js";


export class LoanController{

   async getPendingConfirmed(req:Request, res:Response):Promise<Response>{
        try {

            const useCase = makeReturnPendingConfirmed();
            const result = await useCase.pendingConfirmed();

            if(!result)throw new Error("Erro ao buscar dados");

            return res.status(200).json({success:true, loans:result});
            
        } catch (error) {
            console.error("Erro controller: ", error);
            return res.status(500).json({success:false, message:"Não foi possível retornar dados de empréstimos"});
        }

    }

    async getLoanByUserId(req:Request<{},{},{userId:number},{}>, res:Response):Promise<Response>{
        try {

            const {userId} = req.body;
            if(!userId){
                return res.status(400).json({success:false, message:"Dados enviados incorretamente"});
            }
            const loanUseCase = makeLoanUser();
            const loans = await loanUseCase.getLoansUser(userId);

            if(!loans)throw new Error("Falha ao retornar dados de empréstimos");

            console.log("Dados retornados com sucesso!");
            return res.status(200).json({success:true, loans:loans});
            
        } catch (error) {
            console.error("Error: ", error);
            return res.status(500).json({success:false, message:"Nâo foi possível retornar dados de empréstimos do usuário"});
        }
    }

    async getLoanByBookId(req:Request<{},{},{bookId:number},{}>, res:Response):Promise<Response>{
        try {

            const {bookId} = req.body;
            console.log("id do livro: ", bookId);

            if(!bookId){
                return res.status(400).json({success:false, message:"Dados enviado incorretamente"});
            }

            const loanUseCase = makeLoanBookById();

            const loans = await loanUseCase.getByBookId(bookId); 

            if(!loans)throw new Error("Não foi possível encontrar dados de empréstimos");

            return res.status(200).json({success:true, message:"Dados encontrados com sucesso!", loans:loans})
            
        } catch (error) {
            console.error("Falha ao buscar dados de empréstimos desse livro: ", error);
            return res.status(500).json({succes:false, message:"Falha interna ao encontrar dados de emepréstimos desse livro"})
        }
    }

    async createLoan(req:Request<{},{},Loan>, res:Response):Promise<Response>{
        try {
            console.log(req.body);
            const{id,idUser,idBook,loanDate,status,returned} = req.body;
            
            if(!idUser || !idBook || !loanDate){
                return res.status(400).json({success:false, message:"Dados enviados incorretamente"});
            }
           
            const loanUseCase = makeCreateLoan();
            
            const loan = new Loan(0,idUser, idBook,loanDate,"",false);
            const resultInsert = await loanUseCase.create(loan);

            if(!resultInsert)throw new Error("Erro ao inserir novo empréstimo na base de dados");

            return res.status(201).json({success:true, messsage:'empréstimo criado com sucesso'});
            
        } catch (error) {
            console.error("Erro ao criar novo empréstimo: ", error);
            return res.status(500).json({success:false, message:"Falha ao criar novo empréstimo"});
        }
    }
    async confirmLoan(req:Request<{},{},{idLoan:number}>, res:Response):Promise<Response>{
        try {

            const {idLoan} = req.body;

            if(!idLoan)return res.status(400).json({sucess:false, message:"Dados enviados incorretamente"});

            const loanUseCase = makeConfirmLoan();

            const isConfirmed = await loanUseCase.confirmLoan(idLoan);

            if(!isConfirmed)throw new Error("falha interna ao fazer confirmação de empréstimo");

            return res.status(200).json({success:true, message:"Empréstimo confirmado com sucesso"});

            
        } catch (error) {
            console.error("Falha ao confirmar empréstimo do usuário: ", error);
            return res.status(500).json({success:false, message:"Não foi possível confirmar empréstimo"});
        }
    }

    async cancelLoan(req:Request<{},{},{idLoan:number}>, res:Response):Promise<Response>{
        try { 

            const {idLoan} = req.body;

            if(!idLoan)return res.status(400).json({success:false, message:"Dados enviados incorretamente"});

            const loanUseCase = makeCancelLoan();

            const isCancelled = await loanUseCase.cancel(idLoan);

            if(!isCancelled)throw new Error("Cancelamento de empréstimo falhou");

            return res.status(200).json({success:true, message:"Empréstimo cancelado com sucesso!!"});
            
        } catch (error) {
            console.error("Falha ao cancelar empréstimo: ", error);
            return res.status(500).json({success:false, message:"Falha interna oa cancelar empréstimo"});
        }
    }

    async historicLoanUserConfirmed(req:Request<{},{},{idUser:number},{}>, res:Response):Promise<Response>{
        try {

            let userId:number;
            
            const {idUser} = req.body;

            if(!idUser){
                userId = req.user?.id;
            }else{
                userId = idUser;
            }

            const loanUseCase = makeHistoricUser();

            const loans = await loanUseCase.historicByUser(userId);

            if(loans.length === 0 )throw new Error("Não foram encontrados empréstimos confirmados desse usuário");
            
            return res.status(200).json({success:true, message:"dados encontrados com sucesso: ", loans:loans});
        } catch (error) {
            console.error("Falha ao buscar historico de empréstimos do usuário: ", error);
            return res.status(500).json({success:false, message:"Falha interna ao buscar dados de empréstimos do usuário"});
        }
    }
}