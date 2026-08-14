import { catchAsync } from '../../utility/catchAsync';
import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
import { sendResponse } from '../../utility/sendResponse';
  


const Registar_controller = catchAsync(async(req: Request, res: Response, next: NextFunction)=>{



      const result = await authService.register_service(req.body);

      sendResponse(res,{
        success: true,
        statusCode: 200,
        message: "User created successfully",
        data: result
      })


}) 


const Login_controller = catchAsync(async(req: Request, res: Response, next: NextFunction)=>{

    const {accessToken,refreshToken} = await authService.login_service(req.body);    

      res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'none',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'none',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });


    sendResponse(res,{
        success: true,
        statusCode: 200,
        message: "User logged in successfully",
        data: {accessToken,refreshToken}
      })

})


const refresh_token_controller = catchAsync(async (req:Request,res:Response,next:NextFunction)=>{


    const token = req.cookies.refreshToken;

    const { accessToken } = await authService.refresh_token_service(token);

    res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'none',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    

    sendResponse(res,{
        success:true,
        statusCode: 200,
        message:"token generated ok",
        data:{
            accessToken
        }
    })


})


const currentuserdeatils = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const userid = req.user?.id

    const result = await authService.currentuserdeatils(userid as string);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User retrieved successfully",
        data: result
    });

});


export const authController = {
 Registar_controller,
 Login_controller,
 refresh_token_controller,
 currentuserdeatils
}