import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

const createToken = (payload:JwtPayload,secret:string,expiresIn:SignOptions)=>{

    const token = jwt.sign(
        payload,
        secret,
        {expiresIn} as SignOptions);

    return token;

}

const varifytoken= (token:string,secret:string)=>{

    try{
     
        const varifytoken = jwt.verify(token,secret)

         return {
            success:true,
            data:varifytoken
         }

    }
    catch(error:any){

        return{
            success:false,
            error : error.message
        }

    }
    

}

export const jwtUtility = {
    createToken,
    varifytoken
}


