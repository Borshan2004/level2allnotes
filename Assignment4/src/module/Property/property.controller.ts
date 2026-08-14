import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../utility/catchAsync';
import { sendResponse } from '../../utility/sendResponse';
import { PropertyService } from './property.service';
import { RentalService } from '../Rentals/rentals.service';






const getAllproperty = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const query = req.query;


    const result = await PropertyService.getAllproperty(query);


    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Properties retrieved successfully",
        data: result
    });

});


const getproperty_by_id = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const getproperty_by_id = req.params.id;

    const result = await RentalService.getrentalRequests_by_id(getproperty_by_id as string);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "property request retrieved successfully",
        data: result
    });
});

export const PropertyController = {
    getAllproperty,
    getproperty_by_id
};