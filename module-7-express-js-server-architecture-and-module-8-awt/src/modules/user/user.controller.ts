import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";
import sendResponse from "../../utility/sendResponse";

const createUser = async (req: Request, res: Response) => {



    try {

        const result = await userService.createUserIntoDB(req.body);

        res.status(201).json({
            message: "new data is inserted",
            data: result.rows[0]
        })


    }
    catch (error: any) {
        res.status(500).json({
            message: error.message,
            error: error,
        })
    }

}

const getUser = async (req: Request, res: Response) => {
    console.log("this is new thing: ", req.user)
    try {

        const result = await userService.getUserFromDB();
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Users retrived successfully",
            data: result.rows
        })



    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error.message,
            error: error

        })
    }

}

const getUserById = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const result = await userService.getUserByIdFromDB(id as string)

        if (result.rows.length === 0) {

            sendResponse(res, {
                statusCode: 200,
                success: false,
                message: "data id is not exist",
                data: {}
            })
        }



        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Users retrived successfully",
            data: result.rows
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error

        })
    }

}

const putUser = async (req: Request, res: Response) => {

    const { id } = req.params;


    try {
        //in the update if we use the calesce then if we dont want to udpate a data 
        //by using that we can stay the data not updated if we dont use that then 
        //we get null for not updating that data
        const result = await userService.putUserDB(req.body, id as string)



        if (result.rows.length === 0) {
            res.status(500).json({
                success: false,
                message: "data id is not exist",
                data: {}

            })
        }

        res.status(200).json({
            success: true,
            message: "Users data is updated suceesfully",
            data: result.rows[0],
        });



    }
    catch (error: any) {

        res.status(404).json({
            success: false,
            message: error.message,
            error: error

        })
    }


}

const deleteUser = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const result = await userService.deleteUserDB(id as string);

        if (result.rowCount === 0) {
            res.status(500).json({
                success: false,
                message: "data id is not exist",
                data: {}

            })
        }

        res.status(200).json({
            success: true,
            message: "Users data is deleted suceesfully",
            data: {},
        });

    }
    catch (error: any) {

        res.status(404).json({
            success: false,
            message: error.message,
            error: error

        })

    }

}

export const userController = {

    createUser,
    getUser,
    getUserById,
    putUser,
    deleteUser

}