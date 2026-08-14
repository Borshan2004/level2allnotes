import { catchAsync } from '../../utility/catchAsync';
import { Request, Response, NextFunction } from 'express';
import { adminService } from './admin.service';
import { sendResponse } from '../../utility/sendResponse';


const getAllUsers_controller = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const result = await adminService.getAllUsers();

    sendResponse(res, {
        success: true,
        statusCode: 200,
        message: "Users retrieved successfully",
        data: result
    })

})


const updateUserStatus_controller = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const { id } = req.params ;

    const result = await adminService.updateUserStatus(id as string, req.body);

    sendResponse(res, {
        success: true,
        statusCode: 200,
        message: "User status updated successfully",
        data: result
    })

})


const getAllProperties_controller = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const result = await adminService.getAllProperties();

    sendResponse(res, {
        success: true,
        statusCode: 200,
        message: "Properties retrieved successfully",
        data: result
    })

})


const getAllRentalRequests_controller = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const result = await adminService.getAllRentalRequests();

    sendResponse(res, {
        success: true,
        statusCode: 200,
        message: "Rental requests retrieved successfully",
        data: result
    })

})


export const adminController = {
    getAllUsers_controller,
    updateUserStatus_controller,
    getAllProperties_controller,
    getAllRentalRequests_controller
}