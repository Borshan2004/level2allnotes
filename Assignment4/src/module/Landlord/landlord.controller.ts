import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../utility/catchAsync';
import { sendResponse } from '../../utility/sendResponse';
import { landlordService } from './landlord.service';


const createProperty = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const login_user_id = req.user?.id; 

    const payload = req.body;

    const result = await landlordService.createProperty(payload, login_user_id as string);
    
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Property created successfully",
        data: result
    });


});

const updateProperty_put = catchAsync(async (req: Request, res: Response,next:NextFunction) => {


    const id = req.params.id;

    const payload = req.body;

    const result = await landlordService.updateProperty_put(id as string, payload);


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Property updated successfully",
        data: result
    });


})


const deleteProperty = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const id = req.params.id;   

    const result = await landlordService.deleteProperty(id as string);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Property deleted successfully",
        data: result
    });


})

const getallrentalrequests =catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const result = await landlordService.getallrentalrequests();

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "all reantals retrieved successfully",
        data: result
    });

});


const rentalrequstpathch = catchAsync(async (req: Request, res: Response,next:NextFunction) => {


    const id = req.params.id;

    const payload = req.body;

    const result = await landlordService.rentalrequstpathch(id as string, payload);


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "rental request updated successfully",
        data: result
    });


})

export const landlordController = {
    createProperty,
    updateProperty_put,
    deleteProperty,
    getallrentalrequests,
    rentalrequstpathch
};
