import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../../../infrastructure/jwt/jwtToken.js";



export function authHeader(req:Request, res:Response,next:NextFunction):Response | void{
    try {

        //pega os dados enviados no cabeçalho da requidição
        const header = req.headers.authorization;
         if (!header) {
            throw new Error("Cabeçalho não encontrado");
        }
        const [type,token] = header?.split(" ");

        if(type !== "Bearer" || !token)throw new Error("Credenciais enviados incorretamente");

        const verify = verifyToken(token);

        if(!verify)throw new Error("Token inválido");

        req.user = verify;

        next();

        
    } catch (error) {
        console.error("Falha na autenticação: ", error);
        return res.status(401).json({success:false, message:"credenciais invalidas"});
    }
}