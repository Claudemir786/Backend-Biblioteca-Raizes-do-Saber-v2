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

type LoanVerify = RowDataPacket&{
    id:number;
    id_user:number;
    id_book:number;
    status:string;
    loan_date:string;
    returned:boolean;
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
                console.log("falha ao encontrar dados de empréstimo do livro em questão");
            }

            console.log("Dados encontrados com sucesso\nRetornando dados ....");
            return result;
            
    }

    //cria o empréstimo
    async createLoan(loan: Loan): Promise<boolean> {
        
        const [rows] = await pool.query<ResultSetHeader>(`INSERT INTO loans (id_user,id_book,loan_date)
                                                          VALUES(?,?,?)`,[loan.idUser,loan.idBook,loan.loanDate]);

        if(rows.affectedRows === 0 ){
            console.log("insert não foi concluido no banco de dados")
        }
        
        console.log("dados inseridos com sucesso no banco de dados!");

        return true;
        
    }

    //marca o emprestimo como confirmado
    async confirmLoan(idLoan:number): Promise<boolean> {

            const [result] = await pool.query<ResultSetHeader>(`UPDATE loans
                                                                SET
                                                                    status = "confirmed"
                                                                WHERE id = ?`,
                                                                [idLoan]
                                                                );
            
            if(result.affectedRows === 0 ){
                console.log("Erro ao alterar o status para `confirmed` no banco de dados")
                return false;

            }
            console.log("Status alterado sucesso!");
            return true;       
    }

    //cancela empréstimo
    async cancelLoan(id: number): Promise<boolean> {

        //verifica se o empréstimo ja está cancelado
        const [verifyLoan] = await pool.query<LoanVerify[]>(`SELECT * FROM loans WHERE id = ?`, [id]);
        if(verifyLoan.length === 0 ){
            console.log("Não foi possível verificar se o enpréstimo ja foi cancelado ou não")
            return false;
        }

        if(verifyLoan[0].returned && verifyLoan[0].status === "confirmed"){
            console.log("esse empréstimo ja está cancelado")
            return true;
        }


        //cancela o empréstimo
        const [loan] = await pool.query<ResultSetHeader>(`UPDATE loans SET returned = true, status = "confirmed" WHERE id = ?`, [id]);

        if(loan.affectedRows === 0){
            console.log("Falha ao cancelar empréstimo  no banco de dados");
            return false;
        }
        console.log("Empréstimo cancelado com sucesso!!");
        return true;    
    }

    //histórico de empréstimo devolvidos do usuário
    async historicLoanUser(userId: number): Promise<LoanReturn[]> {
       
            const [loanUser] = await pool.query<LoanReturn[]>(`SELECT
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
                                                AND returned = true `, [userId]);

            if(loanUser.length === 0 ){
                console.log("Falha ao buscar histórico de devolvidos do usuário no banco de dados")
                return [];
            };
            console.log("Dados encontrados com sucesso\nRetornando...");

            return loanUser;
            
    }
}