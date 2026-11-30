export class Loan{

    id:number;
    idUser:number;
    idBook:number;
    loanDate:number;
    isActive:boolean;
    returned:boolean;

    constructor( id:number,idUser:number,idBook:number,loanDate:number,isActive:boolean,returned:boolean){
        this.id = id;
        this.idUser = idUser;
        this.idBook = idBook;
        this.loanDate = loanDate;
        this.isActive = isActive;
        this.returned = returned;
    }
}