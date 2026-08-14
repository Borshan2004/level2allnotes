
import { Request,Response,NextFunction } from "express"


import {catchAsync} from "../utility/catchAsync"
import { jwtUtility } from "../utility/jwt"
import config from "../config"
import { JwtPayload } from "jsonwebtoken"
import { prisma } from "../lib/prisma"
import { Userrole } from "../../generated/prisma/enums"





declare global {
    namespace Express{
        interface Request {
            user?:{
                email:string,
                name:string,
                id:string,
                role:string
            }
        }
    }
}



export const auth = (...requiredRoles:Userrole[])=>{

    return catchAsync(async (req:Request,res:Response,next:NextFunction)=>{

        const token = req.cookies.accessToken ? req.cookies.accessToken : req.headers.authorization?.startsWith("Bearer ") ? req.headers.authorization?.split(" ")[1] :  req.headers.authorization; 

        if(!token){
            throw new Error("You are not login . Please Log in to access this resource .")

        }

        const varifytoken = jwtUtility.varifytoken(token,config.jwt_access_token_secret as string);

        if(!varifytoken.success){
            throw new Error(varifytoken.error)
        }


        const {email,name,id,role} = varifytoken.data as JwtPayload;


        console.log("decoded role:", JSON.stringify(role));
console.log("required roles:", requiredRoles);

        if(requiredRoles.length&&!requiredRoles.includes(role)){
         
                throw new Error("Forbidden. You don't have permission to access this resource.");
        }

        
        const user = await prisma.users.findUnique({
            where:{
                id,email,name,role
            }
        })

        if(!user){
              throw new Error("User not found. Please log in again.");
        }

        req.user = {
            email,
            name,id,role
        }

        next()

    })

}