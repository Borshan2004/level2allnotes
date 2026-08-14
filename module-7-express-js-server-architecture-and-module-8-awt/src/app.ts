import express, { type Application, type Request, type Response } from "express";
const app: Application = express()
const port = config.ports;


app.use(express.json())
app.use(express.text());
app.use(express.urlencoded({extended:true}))

import config from "./config";
import { pool } from "./db";
import { userRouter } from "./modules/user/user.route";
import { profileRouter } from "./modules/proflie/profile.route";
import { loginRouter } from "./modules/auth/auth.route";

import fs from "fs"
import logger from "./middleware/logger";
import cookieParser from "cookie-parser";

import cors from "cors";
import gobalerror from "./middleware/gobalerrorhander";

//custom middleware
app.use(logger)
app.use(cookieParser())

const corsOptions = {
  origin: 'http://localhost:3000',
}

app.use(cors(corsOptions))
app.use(gobalerror)

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: "express server",
        "author": "borshan"
    })
})

app.use("/api/users",userRouter)

app.use("/api/profile",profileRouter)

app.use("/api/auth",loginRouter)







export default app;