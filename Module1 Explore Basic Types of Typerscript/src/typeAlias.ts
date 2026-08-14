type User ={
    id:number,
    name:{
        firstname:string,
        lastname:string

    },
    gender:"male"|"female",
    contactNo:string,
    address:{
        division:string,
        city:string,
    }
}

const user1:User = {
    id:12353,
    name:{
        firstname:"Borshan",
        lastname:"Purification"
    },
    gender:"male",
    contactNo:"01712345678",
    address:{
        division:"Dhaka",
        city:"Dhaka"
    }
}

const user2:User = {
    id:12354,
    name:{
        firstname:"Anik",
        lastname:"hd "
    },
    gender:"male",
    contactNo:"01712345678",
    address:{
        division:"Dhaka",
        city:"Dhaka"
    }
}


//for function

//input the last part is the return type
type AddFunction = (a:number,b:number)=> number;

const add:AddFunction = (a,b)=> a+b;