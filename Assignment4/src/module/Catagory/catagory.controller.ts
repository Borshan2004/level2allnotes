import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../utility/catchAsync';
import { sendResponse } from '../../utility/sendResponse';
import { CategoryService } from './catagory.service';


const createcatagory = catchAsync(async (req: Request, res: Response,next:NextFunction) => {


    const payload = req.body;

    const result = await CategoryService.createcatagory(payload);
    
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Category created successfully",
        data: result
    });


});


const getCategories = catchAsync(async (req: Request, res: Response,next:NextFunction) => {

    const result = await CategoryService.getCategories();

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Categories retrieved successfully",
        data: result
    });

});

export const CategoryController = {
    createcatagory,
    getCategories
};