import { NextFunction, Request, Response } from "express";
import { PaymentService } from "./payment.service";
import { sendResponse } from "../../utility/sendResponse";
import { catchAsync } from "../../utility/catchAsync";


const createCheckoutSession = async (req: Request, res: Response, next: NextFunction) => {

    const user_id = req.user?.id;
    const rental_request_id = req.body.rentalRequestId

    const result = await PaymentService.createCheckoutSession(user_id as string, rental_request_id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "pay request retrieved successfully",
        data: result
    });

};

const confirmPayment = async (req: Request, res: Response, next: NextFunction) => {

    try {

        const event = req.body as Buffer

        const signature = req.headers['stripe-signature']!;

        await PaymentService.confirmPayment(event, signature as string)


        sendResponse(res, {
            success: true,
            statusCode: 200,
            message: "Webhook triggered successfully",
            data: null
        })


    }
    catch (err) {
        console.error("Webhook error:", err);
        res.status(400).send(`Webhook Error: ${(err as Error).message}`);
    }


};

const getpaymenthistory = catchAsync(async(req:Request,res:Response,next:NextFunction)=>{


    const result = await PaymentService.getpaymenthistory()

    sendResponse(res, {
            success: true,
            statusCode: 200,
            message: "payment history triggered successfully",
            data: result
        })


})

const getpaymenthistorybyid =catchAsync(async(req:Request,res:Response,next:NextFunction)=>{

    const id = req.params.id;

    const result = await PaymentService.getpaymenthistorybyid(id as string)

    sendResponse(res, {
            success: true,
            statusCode: 200,
            message: "payment history triggered successfully",
            data: result
        })


})

export const PaymentController = { createCheckoutSession, confirmPayment,getpaymenthistory,getpaymenthistorybyid };