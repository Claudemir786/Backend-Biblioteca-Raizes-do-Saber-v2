import { getBooksUseCase } from "../../../aplication/useCases/book/getBoooksUseCase.js";
import { MysqlBookRepositories } from "../../../infrastructure/repositories/MysqlBookRepository.js";



export default function makeGetBooks(){


    const bookRepository = new MysqlBookRepositories();

    const bookUseCase = new getBooksUseCase(bookRepository);

    return bookUseCase;
}