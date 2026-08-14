//object destructuring
//array destructuring


const user = {

    name:{
        first:"Borshan",
        last:"Purification"
    },
    age:23,
    city:"Dhaka",    
    gender:"male",
    favouritecolor:"blue"
}

const {favouritecolor,name:{first:changefirstname}}= user;

console.log(favouritecolor,changefirstname)

//array destructuring

const friends:string[] = ["oliver","angkon","kaybo"]

const [,second,B]= friends;

console.log(second);
