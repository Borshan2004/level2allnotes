import { prisma } from "../../lib/prisma";

const getAllUsers = async () => {

    const result = await prisma.users.findMany({
        omit: {
            password: true
        }
    });

    return result;
}


const updateUserStatus = async (id: string, payload: { status: string }) => {

    const result = await prisma.users.update({
        where: {
            id
        },
        data: {
            status: payload.status
        },
        omit: {
            password: true
        }
    })

    return result;
}


const getAllProperties = async () => {

    const result = await prisma.property.findMany({
        include: {
            category: true
        }
    });

    return result;
}


const getAllRentalRequests = async () => {

    const result = await prisma.rentalRequest.findMany();

    return result;
}


export const adminService = {
    getAllUsers,
    updateUserStatus,
    getAllProperties,
    getAllRentalRequests
}