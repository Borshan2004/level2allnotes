import Stripe from "stripe"
import { prisma } from "../../lib/prisma";
import { stripe } from "../../lib/stripe";
import config from "../../config";
import { handleCheckoutCompleted } from "./payment.utils";

const createCheckoutSession = async (userId: string, rentalRequestId: string) => {

    const transactionResult = await prisma.$transaction(async (tx) => {


        const userdata = await tx.users.findUnique({
            where: {
                id: userId
            }
        })

        if (!userdata) throw new Error("User not found");

        const rentalRequest = await tx.rentalRequest.findUniqueOrThrow({
            where: { id: rentalRequestId },
            include: { property: true },
        });

        if (rentalRequest.terrantId !== userId) throw new Error("Not authorized");
        if (rentalRequest.status !== "Approved") throw new Error("Not approved yet");



        const session = await stripe.checkout.sessions.create({
            line_items: [{
                price_data: {
                    currency: "usd",
                    product_data: { name: `Rental payment - ${rentalRequest.property.title}` },
                    unit_amount: Math.round(rentalRequest.property.price * 100),
                },
                quantity: 1,
            }],
            mode: "payment",
            customer_email: userdata.email,
            success_url: `${config.app_url}/payments/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${config.app_url}/payments/cancel`,
            metadata: { rentalRequestId: rentalRequest.id, userId: userdata.id },
        })

        await prisma.payment.upsert({
            where: { rentalRequestId: rentalRequest.id },
            create: {
                rentalRequestId: rentalRequest.id,
                amount: rentalRequest.property.price,
                transactionId: session.id,
                status: "pending",
                provider: "Stripe",
            },
            update: {
                transactionId: session.id,
                status: "pending",
            },
        });

        return session.url;




    })


    return { paymentUrl: transactionResult };
};



const confirmPayment = async (payload: Buffer, signature: string) => {


    const endpointSecret = config.stripe_webhook_secret as string

    const event = stripe.webhooks.constructEvent(
        payload,
        signature,
        endpointSecret
    );


    switch (event.type) {
        case "checkout.session.completed":
            await handleCheckoutCompleted(event.data.object as any);
            break;
        default:
            console.log(`Unhandled event type ${event.type}`);
    }

};


const getpaymenthistory = async()=>{

   const historyofpayment = await prisma.payment.findMany()

    return historyofpayment;

}


const getpaymenthistorybyid = async(id:string)=>{

    const historyofpaymentbyid = await prisma.payment.findUniqueOrThrow({
        where:{
            id
        }
    })

    return historyofpaymentbyid;

}

export const PaymentService = { createCheckoutSession, confirmPayment,getpaymenthistory,getpaymenthistorybyid };