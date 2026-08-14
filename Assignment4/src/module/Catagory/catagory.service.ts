import { prisma } from "../../lib/prisma";




const createcatagory = async(payload: any) => {

    const result = await prisma.category.create({
        data:{
            ...payload,
            
        }
    })

    return result;

}


const getCategories = async() => {

    const result = await prisma.category.findMany();        

    return result;
}

export const CategoryService = {
    createcatagory,
    getCategories
}