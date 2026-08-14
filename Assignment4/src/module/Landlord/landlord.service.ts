import { prisma } from "../../lib/prisma";




const createProperty = async(payload: any, userId: string) => {

    const result = await prisma.property.create({
        data:{
            ...payload,
            landlordId:userId
        }
    })

    return result;

}


const updateProperty_put = async(id: string, payload: any) => {

    const result = await prisma.property.update({
        where:{
            id
        },
        data:{
            ...payload
        }
    })

    return result;
}


const deleteProperty = async(id: string) => {

    const result = await prisma.property.delete({   
    
    where:{
        id  
    }

    })

    return result;
}

const getallrentalrequests = async()=>{

    const result = await prisma.rentalRequest.findMany({
        include:{
            reviews:true
        }
    });
    return result

}


const rentalrequstpathch = async(id: string, payload: any) => {

    const result = await prisma.rentalRequest.update({
        where:{
            id
        },
        data:payload
        
    })

    return result;
}

export const landlordService = {
    createProperty,
    updateProperty_put,
    deleteProperty,
    getallrentalrequests,
    rentalrequstpathch
}