//keyof-> type operator 



//key: value


type RichPeopleVehicle={
    car: string,
    bike:string,
    cng:string
}

//when string work as a type than it is called string literal type
type myvehicle1 = "bike" |"car" | "cng"

type myvehicle2 = keyof RichPeopleVehicle

//when we use keyof with a type than it will return the keys of that type as a union type and we can use that union type for any type that we want to use that for and we can make sure that the generic type will have the properties that we want to have in that type and we can use that type for any type that we want to use that for
//here the myvehicle1 and myvehicle2 both are working as same 
//here both casese the keys are same
const myvehicle:myvehicle2 = "bike"







type User={

    id:number,
    name:string,
    address:{
        city:string,
    }
}



const user = {
    id:222,
    name:"hasnain",
    address:{
        city:"Dhaka",
    }

}

//we need to define what key will be in the key so we needd to use the keyof so that w
//we dont need to write like key:"id" |"name" | "address" only this wil be in the key but to
//write this is very hard so we use the keyof here 

//here we need to specifiy what should be in the key
//here we also use the generic for gernalize this

const getPropertyfromObject = <T>(obj:T,key:keyof T)=>{
    return obj[key];
}


const result1 = getPropertyfromObject(user,"id")

console.log(result1);

const user2 ={
    id:223,
    name:"Sabbir",
    address:{
        city:"Dhaka",      
    }
}


const result2 = getPropertyfromObject(user2,"name")
console.log(result2);