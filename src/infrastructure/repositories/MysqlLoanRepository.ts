import { ResultSetHeader, RowDataPacket } from "mysql2";
import { Loan } from "../../domain/entities/Loan.js";
import pool from "../database/connection.js";
import { ILoanRepository } from "../../domain/repositories/ILoanRepository.js";


type LoanReturn = RowDataPacket&{
    id:number;
    title:string;
    user_name:string;
    last_name:string;
    status:string;
    loan_date:string;
} 


export class MysqlLoanRepository implements ILoanRepository{

    async loanPendingAndConfirmed(): Promise<LoanReturn[]> {       

        const [result] = await pool.query<LoanReturn[]>(`SELECT 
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

        return result;

    }

    //histórico de livro emprestado e ativos do usuário ele retorna o nome do livros,data e estado
    async getLoanByUser(userId: number): Promise<LoanReturn[]> {
      

            const [result] = await pool.query<LoanReturn[]>(`SELECT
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

            return result;            
    }

    //busca empréstimo com base no livro e retorna os usuários e a data
    async getLoanByBook(bookId: number): Promise<LoanReturn[]> {

            const [result] = await pool.query<LoanReturn[]>(`SELECT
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

            if(result.length === 0){
                console.error("falha ao encontrar dados de empréstimo do livro em questão");
            }

            console.log("Dados encontrados com sucesso\nRetornando dados ....");
            return result;
            
    }

    //cria o empréstimo
    async createLoan(loan: Loan): Promise<boolean> {

        const [rows] = await pool.query<ResultSetHeader>(`INSERT INTO loans (id_user,id_book,loan_date)
                                                          VALUES(?,?,?)`,[loan.idUser,loan.idBook,loan.loanDate]);

        if(rows.affectedRows === 0 ){
            console.error("insert não foi concluido no banco de dados")
        }
        
        console.log("dados inseridos com sucesso no banco de dados!");

        return true;
        
    }

    //marca o emprestimo como confirmado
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
    async historicLoanUser(userId: number): Promise<null | LoanReturn[]> {
        try {

            const [loanUser] = await pool.query<LoanReturn[]>(`SELECT * FROM loans WHERE user_id = ? AND returned = true`, [userId]);

            if(loanUser.length === 0 )throw new Error("Falha ao buscar histórico de devolvidos no banco de dados");
            console.log("Dados encontrados com sucesso");

            return loanUser;
            
        } catch (error) {
            console.error("Erro: ", error);
            return null;
        }
    }
}