import { PropertyWhereInput } from "../../../generated/prisma/models";




export interface Ipostquery extends PropertyWhereInput {

    searchTerm?:string,
    propertyType?:string,
    amenities?:string

   

}