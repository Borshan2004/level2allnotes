import { error } from "console";
import { prisma } from "../../lib/prisma";




const cretereview = async(payload: any, userId: string) => {

    const {rating,comment,rentalRequestId} = payload


    const rentalrequest = await prisma.rentalRequest.findUniqueOrThrow({
        where:{
            id:rentalRequestId
        }
    })

    if(rentalrequest.status!=='Approved'){
        throw error("rental reqeust is not apprved")
    }

    const propertyid = rentalrequest.propertyId;



    const result = await prisma.review.create({
        data:{
            rating: rating,
            comment: comment,
            rentalRequestId: rentalRequestId,
            propertyId: propertyid,
            terrantId: userId
        }
    })

    return result

}




export const Reviewsservice = {
    cretereview,
    
}