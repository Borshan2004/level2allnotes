//interface -> object type : array, function, object

//interface only can be used for object type we can not use that for the primitive data 


//object            

interface Iuser{
    name:string,
    age:number,
}

interface IuserwithRole extends Iuser{
    role:string
}

const user1:IuserwithRole = {

    name:"Borshan",
    age:22,
    role:"Senior Software Engineer"

}

//function 




type Friends = string[];

interface Ifriends{
    //index signature
    [index:number]:string //here in the index it wil be number but the value of the index will be string it indicates this

}

//const friends: Friends = ['Borshan', 'Sabbir', 'Shawon']
const friends: Ifriends = ['Borshan', 'Sabbir', 'Shawon']


//for funciton

//funcion is a  special kind of object type in typescript

interface Iadd{
    (a:number,b:number):number
}

const add: Iadd = (a, b) => {
    return a + b;

}

//array and function type allis use is recommended to use type alias but for object type it is recommended to use interface because interface can be extended but type alias can not be extended.
//object we can use interface but for array and function type it is recommended to use type alias because it is more readable and easier to understand.

//when you declare a interface you must have to use that 