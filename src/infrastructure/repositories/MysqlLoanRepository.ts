import { ResultSetHeader, RowDataPacket } from "mysql2";
import { Loan } from "../../domain/entities/Loan.js";
import pool from "../database/connection.js";
import { ILoanRepository } from "../../domain/repositories/ILoanRepository.js";


export type UserLoanActive = RowDataPacket&{
    id:number;
    title:string;
    user_name:string;
    last_name:string;
    status:string;
    loan_date:string;
}


export class MysqlLoanRepository implements ILoanRepository{

    async loanPendingAndConfirmed(): Promise<null | UserLoanActive[]> {
        try {

            const [result] = await pool.query<UserLoanActive[]>(`SELECT 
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
                                                    u.last_name,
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

    //busca empréstimo com base no livro e retorna os usuários e a data
    async getLoanByBook(bookId: number): Promise<null | UserLoanActive[]> {
        try {

            const [result] = await pool.query<UserLoanActive[]>(`SELECT
                                                                    l.id,
                                                                    b.title,
                                                                    u.user_name,
                                                                    u.last_name,
                                                                    l.status,
                                                                    l.loan_date

                                                                FROM loans l
                                                                JOIN books b ON l.id_book = b.id 
                                                                JOIN users u ON l.id_user = u.id
                                                                WHERE l.id_book = ? 
                                                                AND returned = false 
                                                                `,[bookId]);

            if(result.length === 0)throw new Error("falha ao encontrar daods de empréstimo do livro em questão");

            console.log("Dados encontrados com sucesso\nRetornando dados ....");
            return result;
            
            
        } catch (error) {
            console.error("Erro: ", error);
            return null;
        }
    }

    //cria o emprestimo
    async createLoan(loan: Loan): Promise<boolean> {
       try {

        const [rows] = await pool.query<ResultSetHeader>(`INSERT INTO loans (id_user,id_book,loan_date,status)
                                                          VALUES(?,?,?,?)`,[loan.idUser,loan.idBook,loan.loanDate,loan.status]);
        
        if(rows.affectedRows === 0 )throw new Error("Não foi possível realizar o insert no banco");
        console.log("dados inseridos com sucesso no banco de dados!");

        return true;
        
       } catch (error) {
        console.error("Erro ao inserir no banco: ", error);
        return false;
       }
    }

    //marca o emprestimo como  confirmado
    async confirmLoan(idLoan:number): Promise<boolean> {
        try {

            const [result] = await pool.query<ResultSetHeader>(`UPDATE loans
                                                                SET
                                                                    status = "confirmed"
                                                                WHERE id = ?`,
                                                                [idLoan]
                                                                );
            
            if(result.affectedRows === 0 )throw new Error("Erro ao alterar o status para `confirmed`");
            console.log("Status alterado sucesso!");
            return true;
            
        } catch (error) {
            console.error("Erro na consulta: ", error);
            return false;
        }
    }

    //cancela empréstimo
    async cancelLoan(id: number): Promise<boolean> {
        try {


            const [loan] = await pool.query<ResultSetHeader>(`UPDATE loans SET returned = true WHERE id = ? AND status =  "confirmed"`, [id]);

            if(loan.affectedRows === 0)throw new Error("Falha ao cancelar empréstimo");

            return true;
            
        } catch (error) {
            console.error("Erro banco: ", error);
            return false;
        }
    }

    //histórico de empréstimo devolidos do usuário
    async historicLoanUser(userId: number): Promise<null | UserLoanActive[]> {
        try {

            const [loanUser] = await pool.query<UserLoanActive[]>(`SELECT * FROM loans WHERE user_id = ? AND returned = true`, [userId]);

            if(loanUser.length === 0 )throw new Error("Falha ao buscar histórico de devolvidos no banco de dados");
            console.log("Dados encontrados com sucesso");

            return loanUser;
            
        } catch (error) {
            console.error("Erro: ", error);
            return null;
        }
    }
}