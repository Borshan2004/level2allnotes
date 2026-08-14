//1. ? :ternary oerator : decision makinhg 
//2. ?? : nullish coalescing operator : default value (null/undefined)
//3. ?. : optional chaining operator : safe access to nested properties


const ageforvate = (age:number):string=>{

    const result = age >=18 ? "Yor age is eligible for voting" : "Your age is not eligible for voting";

    return result;
}

const ans= ageforvate(23) 

console.log(ans)


const usertheme = null;
//if usertheme is not null or undefined then usertheme value will be set otherwise the 
//default value "light" will be set to theme variable.

const theme = usertheme ?? "light";

console.log(theme)



const user:{
    address:{
        city:string;
        country:string;
        postalCode?:string; //optional property
    }
} = {
    address:{
        city:"Dhaka",
        country:"Bangladesh"
    }
}


const postalCode = user?.address?.postalCode;

