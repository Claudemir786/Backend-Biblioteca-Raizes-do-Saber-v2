import { Book } from "../../../domain/entities/Book.js";
import { IBookrepository } from "../../../domain/repositories/IBookRepository.js";



export class getBooksUseCase{

    constructor(
        private bookRepository:IBookrepository
    ){}

    async books():Promise<Book[] | null>{

        const listBooks = await this.bookRepository.getBooks(); 

        if(listBooks.length>0){
            return listBooks;
        }
        console.log("Livros não encontrados");
        return null;
    }
}