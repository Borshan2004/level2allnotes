

type GenericArray<T> = Array<T>

const friends:GenericArray<string> = ['Borshan', 'Sabbir', 'Shawon'] 

const rollnumbers:GenericArray<number> = [1, 2, 3, 4, 5]

//we we use the gerneics we dont need to chage the value of the alias for number or string 
//we can make that for a gerneic purpose and we can use that for any type we want to use that for


type GenericTuple<X, Y> = [X, Y]


const corditantes:GenericTuple<number, number> = [10, 20]

const user:GenericTuple<string, number> = ['Borshan', 22]   

const user2:GenericTuple<string, string> = ['Borshan', 'Senior Software Engineer']


type userType = {
    name:string,
    age:number
}

const userList:GenericArray<userType> = [
    {
        name:"Borshan",
        age:22
    }
    ,
    {
        name:"Sabbir",
        age:23
    }
    
]

