//arrayy

let bazarlist:string[] = ["apple","banana","grapes"];

bazarlist.push("orange")
//bazarlist.push(102) //this can give me the error as we define this as a string array

let bazartotal:(string|number)[] = ["apple",20,"mango",50]

bazartotal.push(50);
bazartotal.push("banana");



//tuple

let coordinates:[number,number] = [20,50]

let couple:[string,string] = ["husband ","wife"]

let nameid:[string,number] = ["hans",234]

nameid[0]= "jamed"
//nameid[0]=25//this can give me the error as we define this as a string and number array


//reference type object type


const user:{
    firstName:string;
    middleName?:string; //optional type
    lastName:string;
    isMarried?:boolean;
    organization:"Bp World"//value is used as a type and it is fixed
                           // this is called literal types
    readonly organization2:string; // this is also work like literal types but another way and it also works as a constant 
} = {

    firstName:"Borshan",
    // middleName:"Andrio",
    lastName:"Purification",
    // isMarried:false
    organization:"Bp World",
    organization2:"Google"
}

user.middleName ="dj"

// user.organization2="kdafs" // this will give an error as it is readonly

console.log(user)