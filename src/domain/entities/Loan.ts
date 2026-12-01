export class Loan{

    id:number;
    idUser:number;
    idBook:number;
    loanDate:number;
    status:string;
    returned:boolean;

    constructor( id:number,idUser:number,idBook:number,loanDate:number,status:string,returned:boolean){
        this.id = id;
        this.idUser = idUser;
        this.idBook = idBook;
        this.loanDate = loanDate;
        this.status = status;
        this.returned = returned;
    }
}