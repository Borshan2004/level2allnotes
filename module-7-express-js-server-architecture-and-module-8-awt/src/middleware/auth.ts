import type { NextFunction, Request, Response } from "express"

import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config";
import { pool } from "../db";
import type { ROLES } from "../types";

const auth = (...roles:ROLES[]) => {

    return async (req: Request, res: Response, next: NextFunction) => {

        //1.check if the token exits 
        //2.verify the token 
        //3.find the user into database 
        //4.if the user active or not 




        try {


            const token = req.headers.authorization;

            if (!token) {
                res.status(401).json({
                    success: false,
                    message: "Unauthorized access!"
                });
            }

            //we here decoced the token and then using that check is the token is real from the data base

            const decoded = jwt.verify(
                token as string,
                config.secret as string) as JwtPayload


            


            const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1`, [decoded.email])


            const user = userData.rows[0]


            if (userData.rows.length === 0) {
                res.status(404).json({
                    success: false,
                    message: "User not found!"
                })
            }

            if (!user.is_active) {
                res.status(403).json({
                    success: false,
                    message: "User not active!"
                })
            }

            console.log(user)

            if(roles.length&& !roles.includes(user.role)){
                res.status(403).json({ message: "Access denied: Admin role required." })
            }

            //to do this we have to set the index.d.ts
            req.user = decoded

            next();

        }
        catch (error) {

            next(error)
        }


    }

}


export default auth