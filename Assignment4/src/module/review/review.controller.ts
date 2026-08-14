import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../utility/catchAsync';
import { sendResponse } from '../../utility/sendResponse';
import { Reviewsservice } from './review.service';




const cretereview = catchAsync(async (req: Request, res: Response,next:NextFunction) => {


    const login_user_id = req.user?.id;

    const payload = req.body;

    const result = await Reviewsservice.cretereview(payload,login_user_id as string);
    
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Rentals created successfully",
        data: result
    });


});




export const Reviewscontroller = {
  cretereview
};