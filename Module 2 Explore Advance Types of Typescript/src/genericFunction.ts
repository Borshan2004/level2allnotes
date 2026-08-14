const createArraywithGeneric = <T>(value:T)=>{
    return [value];
}



const res1 = createArraywithGeneric(20);
const res2 = createArraywithGeneric("Hello");


//tuple 

const createTuplewithGeneric = <X,Y>(parms1:X,parms2:Y)=>{
    return [parms1,parms2]
}


const res3 = createTuplewithGeneric("Borshan", 22);
const res4 = createTuplewithGeneric("helli",{name:"Borshan", age:22});



const addStudent = <T>(studentinfo:T)=>{

    return {
        course:"Typescript",
        ...studentinfo
    }
}


const stuent1 = {

    name:"Borshan",
    age:22,
    city:"Dhaka",
    hascar:true

}

const studnet2 = {

    name:"Sabbir",
    age:23,
    city:"Dhaka",
    hascar:false,
    married :true
}

const res5 = addStudent(stuent1);
console.log(res5);