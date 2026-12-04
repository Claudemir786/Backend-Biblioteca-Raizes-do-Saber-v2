import jwt, { JwtPayload } from "jsonwebtoken";
import { TokenPayload as TokenPayload } from "../../aplication/interfaces/TokenPayload.js";


//função de criação do token
export function createToken(email:string,id:number,name:string):string | null{

    const secret = process.env.TOKEN;

    if(!secret){
        throw new Error("TOKEN não configurado")
    }

    const token = jwt.sign({email:email,id:id,name:name},secret,{expiresIn:"5h"});

    if(!token){
        console.log("Falha na criação do token");
        return null;
    }
    console.log("Token criado com sucesso");
    return token;
}

//verifica se o token é valido
export function verifyToken(token:string):null | TokenPayload{
    try {

        const secret = process.env.TOKEN;

        if(!secret){
            throw new Error("TOKEN não configurado")
        }

        const verify = jwt.verify(token, secret);
        if(verify === "string"){
            return null;
        }

        return verify as JwtPayload & TokenPayload;

        
    } catch (error) {
        console.error("Token inválido: ", error);
        return null;
    }
}
