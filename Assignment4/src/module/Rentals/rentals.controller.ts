import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../utility/catchAsync';
import { sendResponse } from '../../utility/sendResponse';
import { RentalService } from './rentals.service';



const createrentalRequest = catchAsync(async (req: Request, res: Response,next:NextFunction) => {


    const login_user_id = req.user?.id;

    const payload = req.body;

    const result = await RentalService.createrentalRequest(payload,login_user_id as string);
    
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Rentals created successfully",
        data: result
    });


});


const getrentalRequests = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const result = await RentalService.getrentalRequests();

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Rentals retrieved successfully",
        data: result
    });

});


const getrentalRequests_by_id = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const rentalRequestId = req.params.id;

    const result = await RentalService.getrentalRequests_by_id(rentalRequestId as string);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Rental request retrieved successfully",
        data: result
    });
});

export const RentalsController = {
    createrentalRequest,
    getrentalRequests,
    getrentalRequests_by_id
};