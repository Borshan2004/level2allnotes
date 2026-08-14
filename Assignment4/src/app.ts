import express,{ Application,Request,Response } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import config from "./config";

const app:Application = express();

import {authRoute} from "./module/auth/auth.route";
import { landlordRoute } from "./module/Landlord/landlord.route";
import { CategoryRoute } from "./module/Catagory/catagory.route";
import { RentalsRoute } from "./module/Rentals/rentals.route";
import { PropertyRoute } from "./module/Property/property.route";
import { PaymentRoute } from "./module/Payment/payment.route";
import { ReviewsRoute } from "./module/review/review.route";
import { adminRoute } from "./module/admin/admin.route";

app.use(cors({
    origin: config.app_url,
    credentials: true
}))

app.use('/api/payments/confirm',express.raw({type:'application/json'}))

app.use((req, res, next) => {
  if (req.originalUrl === '/api/payments/confirm') {
    return next(); // skip json parsing for this one route
  }
  express.json()(req, res, next);
});

// app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.get('/',(req:Request,res:Response)=>{
    res.send('Hello World');
});


app.use('/api/auth',authRoute);
app.use('/api/landlord',landlordRoute);
app.use('/api/categories',CategoryRoute);
app.use('/api/rentals',RentalsRoute);
app.use(`/api/property`,PropertyRoute);
app.use('/api/payments',PaymentRoute)
app.use('/api/review',ReviewsRoute)
app.use('/api/admin',adminRoute)

export default app;