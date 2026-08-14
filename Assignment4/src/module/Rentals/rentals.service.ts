import { prisma } from "../../lib/prisma";




const createrentalRequest = async(payload: any, userId: string) => {

    const result = await prisma.rentalRequest.create({
        data:{
            ...payload,
            terrantId:userId
        }
    })
    

    return result;

}


const getrentalRequests = async() => {

    const result = await prisma.rentalRequest.findMany();        

    return result;
}


const getrentalRequests_by_id = async(rentalRequestId: string) => {

    const result = await prisma.rentalRequest.findUnique({ 
        
        where:{
            id:rentalRequestId
        }
     })

     return result;

};


export const RentalService = {
    createrentalRequest,
    getrentalRequests,
    getrentalRequests_by_id
}