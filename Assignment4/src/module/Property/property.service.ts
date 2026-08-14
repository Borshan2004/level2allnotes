import { PropertyWhereInput } from "../../../generated/prisma/models";
import { prisma } from "../../lib/prisma";

import { Ipostquery } from "./property.insterface";




const getAllproperty = async (query: Ipostquery) => {

    console.log(query)


    const add_condition: PropertyWhereInput[] = []

    if (query.searchTerm) {
        add_condition.push({
            OR: [
                {
                    title: {
                        contains: query.searchTerm,
                        mode: "insensitive"
                    }
                },
                {
                    location: {
                        contains: query.searchTerm,
                        mode: "insensitive"
                    }
                }
            ]
        })
    }

    if (query.location) {

        add_condition.push({
            location: query.location
        })


    }


    if (query.price) {
        add_condition.push({
            price: query.price
        })
    }

    if (query.propertyType) {
        add_condition.push({
            category: { name: { equals: query.propertyType, mode: "insensitive" } }
        })
    }

    if (query.amenities) {
        add_condition.push({
            category: {
                description: { contains: query.amenities, mode: "insensitive" }
            }
        });
    }


    const posts = await prisma.property.findMany(
        {


            where: {

                AND: add_condition

            },

            include: {

                category: true
            
            }
        }
    );

    return posts
}



const getrentalRequests_by_id = async (getproperty_by_id: string) => {

    const result = await prisma.rentalRequest.findUnique({

        where: {
            id: getproperty_by_id
        }
    })

    
    return result;

};


export const PropertyService = {
    getAllproperty,
    getrentalRequests_by_id
}