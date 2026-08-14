import type { Request, Response } from "express";
import { authService } from "./auth.service";

const logincontroller = async (req:Request,res:Response)=>{

    try{

        const result = await authService.authloginDB(req.body)

        const {refreshToken,user} = result;

        res.cookie("refreshtoken",refreshToken,{
            secure:false,
            httpOnly:true,
            sameSite:'lax'
        })

         res.status(201).json({
            message: "new data is inserted",
            data: result
        })

    }
    catch(error:any){

        res.status(500).json({
            message: error.message,
            error: error,
        })


    }

}

const refreshtoken = async(req:Request,res:Response)=>{

    try{

        const result = await authService.generateFreshToken(req.cookies.refreshtoken);

        

         res.status(201).json({
            message: "new data is inserted",
            data_token: result
        })

    }
    catch(error:any){

        res.status(500).json({
            message: error.message,
            error: error,
        })


    }
}

export const authController= {

    logincontroller,refreshtoken
}