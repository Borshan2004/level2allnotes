//nullable types


const getUser = (input:string|null)=>{

    if(input){
        console.log(`User found: ${input}`)
    }
    else{
        console.log("User not found")
    }
}

getUser(null)


//unknown type

const discountcalculator = (input:unknown)=>{

    if(typeof input === "number"){
        const discount = input * 0.1;
        console.log(`Discounted price: ${input - discount}`)
    }
    else if(typeof input === "string"){
        const [discountprice] = input.split(" ")
        const discout = Number(discountprice) * 0.1;
        console.log(`Discounted price: ${Number(discountprice) - discout}`)
    }
    else{
        console.log("Invalid input")
    }

}

discountcalculator(100) // valid
discountcalculator("100 taka") // valid
discountcalculator(null) // valid


const throwError = (message:string):never=>{

    throw new Error(message);
}

throwError("This is an error message")