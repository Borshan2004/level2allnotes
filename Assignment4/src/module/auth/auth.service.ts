
import bcrypt from "bcryptjs";
import config from "../../config";
import { prisma } from "../../lib/prisma";
import  { IUser } from "./auth.interface";

import { jwtUtility } from "../../utility/jwt";
import { JwtPayload, SignOptions } from "jsonwebtoken";

const register_service = async (payload: IUser) => {
    
    const { name, email, password, role } = payload;


    const isUserExist = await prisma.users.findUnique({
        where: {
            email: email
        }
    });

    if(isUserExist){
       
        throw new Error("User already exist");
    }


    const passwordHash = await bcrypt.hash(password, Number(config.bcrypt_salt_rounds));

    const user_create = await prisma.users.create({
        data:{
            name,
            email,
            password: passwordHash,
            role
        }
    })


    const user_return = await prisma.users.findUnique({
        where:{
            id: user_create.id,
            email:user_create.email
        },
        omit:{
            password:true
        }
    })




    return user_return;
};


const login_service = async (payload: IUser) => {
    
    const {email,password} = payload;

    const usersdata = await prisma.users.findUniqueOrThrow({
        where:{
            email
        }
    })


    const passwordMatch = await bcrypt.compare(password, usersdata.password);

    if (!passwordMatch) {
        throw new Error("Invalid password");
    }

    const jwtPayload = {
        id: usersdata.id,
        name: usersdata.name,
        email: usersdata.email,
        role: usersdata.role
    }


    const accessToken = jwtUtility.createToken(
        jwtPayload,
        config.jwt_access_token_secret as string,
        config.jwt_access_token_expires_in as SignOptions
    );

    const refreshToken = jwtUtility.createToken(
        jwtPayload,
        config.jwt_refresh_token_secret as string,
        config.jwt_refresh_token_expires_in as SignOptions
    );

    return {
        accessToken,
        refreshToken
    };  







}



const refresh_token_service = async(refeshtoken :string) =>{

    const varifytoken  = jwtUtility.varifytoken(refeshtoken,config.jwt_refresh_token_secret as string);

    if(!varifytoken.success){
        throw new Error(varifytoken.error)
    }


    const {id} = varifytoken.data as JwtPayload;


    const user_refreshtoken  = await prisma.users.findUniqueOrThrow({
        where:{
            id
        }
    }) 

    const newpayload = {
        id,
        name:user_refreshtoken.name,
        email:user_refreshtoken.email,
        role:user_refreshtoken.role
    }

    const accessToken = jwtUtility.createToken(newpayload,config.jwt_access_token_secret as string,config.jwt_access_token_expires_in as SignOptions)
    

    return {accessToken};

}


const currentuserdeatils = async(userid: string) => {

    const result = await prisma.users.findUnique({ 
        
        where:{
            id:userid
        }
     })

     return result;

};




export const authService = {
    register_service,
    login_service,
    refresh_token_service,
    currentuserdeatils
}