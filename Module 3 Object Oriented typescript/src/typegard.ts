
type Alphaneumeric = number| string;

const add = (num1:Alphaneumeric,num2:Alphaneumeric)=>{

    //type guard or type norrowing 

    if(typeof num1==="number"&&typeof num2==="number"){
        return num1+num2
    }
    else{
        return num1.toString()+num2.toString()
    }

     
}

console.log(add(5,6))
console.log(add("d","2"))

//now i am starting 
// for checking we mInly use the guardof

type NormalUser = {
    name:string;

}


type AdminUser={
    name:string;
    role:"admin"
}


const gatherinfo =(user:NormalUser|AdminUser)=>{

    if("role" in user){
        console.log(`${user.name} and ${user.role}`)
    }
    else{
        console.log(`${user.name} `)
    }
}

const data = gatherinfo({name:"hasan",role:"admin"})