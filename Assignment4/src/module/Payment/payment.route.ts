import express from "express";
import { auth } from "../../middleware/auth";
import { PaymentController } from "./payment.controller";
import { Userrole } from "../../../generated/prisma/enums";


const router = express.Router();

router.post("/create", auth("Ternant"), PaymentController.createCheckoutSession);
router.post("/confirm", PaymentController.confirmPayment);
router.get("/",auth(Userrole.Ternant,Userrole.Landlord,Userrole.Admin), PaymentController.getpaymenthistory);
router.get('/:id', auth(Userrole.Ternant, Userrole.Landlord, Userrole.Admin), PaymentController.getpaymenthistorybyid);

export const PaymentRoute = router;