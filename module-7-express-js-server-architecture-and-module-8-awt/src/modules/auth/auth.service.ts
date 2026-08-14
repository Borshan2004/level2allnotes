import { pool } from "../../db";

import bcrypt from "bcrypt";

import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../../config";

const authloginDB = async (payload: { email: string, password: string }) => {

    //1. check the use is exist 
    //2. check the password 
    //3.gernerate the token -> before doing this first install 

    const { email, password } = payload;

    const userdata = await pool.query(`
    SELECT * FROM users WHERE email=$1`, [email])




    if (userdata.rows.length === 0) {
        throw new Error("Invalid Credentials")
    }

    const user = userdata.rows[0];




    const matchpassword = await bcrypt.compare(password, user.password)

    if (!matchpassword) {
        throw new Error("Invalid Credentials")
    }


    const jwtpayload = {
        id: user.id,
        name: user.name,
        is_active: user.is_active,
        email: user.email
    }


    const accessToken = jwt.sign(jwtpayload, config.secret as string, { expiresIn: "1d" })

    const refreshToken = jwt.sign(jwtpayload, config.refreshtokenscret as string, { expiresIn: "1d" })


    return { accessToken, refreshToken,user }


}


const generateFreshToken = async (token: string) => {





    if (!token) {
        throw new Error("Unauthoried");
    }

    //we here decoced the token and then using that check is the token is real from the data base

    const decoded = jwt.verify(
        token as string,
        config.refreshtokenscret as string) as JwtPayload





    const userData = await pool.query(`
            SELECT * FROM users WHERE email=$1`, [decoded.email])


    const user = userData.rows[0]


    if (userData.rows.length === 0) {
        throw new Error("user not found")
    }

    if (!user.is_active) {
        throw new Error("user not active")
    }



    const jwtpayload = {
        id: user.id,
        name: user.name,
        is_active: user.is_active,
        email: user.email
    }


    const accessToken = jwt.sign(jwtpayload, config.secret as string, { expiresIn: "1d" })


    return accessToken

}

export const authService = {

    authloginDB, generateFreshToken
}