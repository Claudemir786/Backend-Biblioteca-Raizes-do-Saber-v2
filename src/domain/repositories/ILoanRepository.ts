import { LoanReturn } from "../entities/LoanReturn.js"; 
import { Loan } from "../entities/Loan.js";



export interface ILoanRepository{

    //busca todos emprestimos pendentes ou confirmados e retorna dados do livro,usuário e status do empréstimo;
    loanPendingAndConfirmed():Promise<LoanReturn[]>;

    //histórico de livro emprestado do usuário ele retorna o nome do livros,data e estado
    getLoanByUser(userId:number):Promise<LoanReturn[] >;

    //busca empréstimo com base no livro e retorna os usuários e a data
    getLoanByBook(bookId:number):Promise<LoanReturn[]>;

    //cria o emprestimo
    createLoan(loan:Loan):Promise<boolean>;

    //marca o emprestimo como  confirmado
    confirmLoan(idLoan:number):Promise<boolean>;

    //cancela empréstimo
    cancelLoan(id:number):Promise<boolean>;

    //histórico de empréstimo devolidos do usuário
    historicLoanUser(userId:number):Promise<null | LoanReturn[]>;
    

    



}