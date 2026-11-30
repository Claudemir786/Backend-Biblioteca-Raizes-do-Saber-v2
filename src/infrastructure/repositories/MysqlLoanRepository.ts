import { RowDataPacket } from "mysql2";
import { Loan } from "../../domain/entities/Loan.js";
import pool from "../database/connection.js";
import { ILoanRepository } from "../../domain/repositories/ILoanRepository.js";

export type RLoanPendingAndConfirmed =RowDataPacket&{
    id:number;
    user_name:string;
    last_name:string;
    title:string;
    loan_date:string;
    date:string;
    status:string

}

export type UserLoanActive = RowDataPacket&{
    id:number;
    title:string;
    user_name:string;
    status:string;
    loan_date:string;
}


export class MysqlLoanRepository implements ILoanRepository{

    async loanPendingAndConfirmed(): Promise<null | RLoanPendingAndConfirmed[]> {
        try {

            const [result] = await pool.query<RLoanPendingAndConfirmed[]>(`SELECT 
                                                    l.id,
                                                    u.user_name,
                                                    u.last_name,
                                                    b.title,
                                                    l.loan_date,
                                                    l.status
                                                
                                                FROM loans l
                                                JOIN users u ON l.id_user = u.id
                                                JOIN books b ON l.id_book = b.id
                                                WHERE returned = false;   
                                                `);

            if(result.length === 0 )throw new Error("Não foram encontrados dados no banco");

            return result;
            
        } catch (error) {
            console.error("Erro :", error);
            return null;
        }
    }

    //histórico de livro emprestado e ativos do usuário ele retorna o nome do livros,data e estado
    async getLoanByUser(userId: number): Promise<null | UserLoanActive[]> {
        try {

            const [result] = await pool.query<UserLoanActive[]>(`SELECT
                                                    l.id,
                                                    b.title,
                                                    u.user_name,
                                                    l.status,
                                                    l.loan_date

                                                FROM loans l
                                                JOIN books b ON l.id_book = b.id 
                                                JOIN users u ON l.id_user = u.id
                                                WHERE l.id_user = ? 
                                                AND returned = false                                
                                                `,[userId]);

            if(result.length === 0 )throw new Error("Não foram encontrados dados a empréstimos");
            return result;
            
        } catch (error) {
            console.error("Erro: ", error);
            return null;
        }
    }

    async getLoanByBook(bookId: number): Promise<null> {
        return null;
    }

    async createLoan(loan: Loan): Promise<boolean> {
        return true;
    }

    async confirmLoan(loan: Loan): Promise<boolean> {
        return true;
    }

    async cancelLoan(id: number): Promise<boolean> {
        return true;
    }

    async historicLoanUser(userId: number): Promise<null> {
        return null;
    }
}