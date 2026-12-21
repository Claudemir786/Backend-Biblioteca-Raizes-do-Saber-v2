import { Loan } from "../../../domain/entities/Loan.js";
import { IBookrepository } from "../../../domain/repositories/IBookRepository.js";
import { ILoanRepository } from "../../../domain/repositories/ILoanRepository.js";

export class CreateLoanUseCase{

    constructor(
        private loanrepository:ILoanRepository,
        private bookRepository:IBookrepository
    ){}

    async create(loan:Loan):Promise<boolean>{

        //busca a quantidade e empréstimos ativos tanto pendentes como confirmados desse livro
        const quantityLoan = await this.loanrepository.getLoanByBook(loan.idBook);
       
        //busca a quantidade de livros em estoque
        const quantityBook = await this.bookRepository.quantityBook(loan.idBook)
        
        if(quantityBook > quantityLoan.length){
        //cria o empréstimo
        console.log("criei");
        const result = await this.loanrepository.createLoan(loan);
            return result;

        }else{
            console.log("Não é possível realizar o empréstimo pois não há mais estoque disponivel");
            return false;
        }
    }
}