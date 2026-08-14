//intance of type guard

//when form a class we create a normal object that is called the instance


class Person {
    name:string;

    constructor(name:string){
        this.name = name;
    }

    getsleep(numberofhours:number){
        console.log(`Number of hours of sleep is ${numberofhours}`)
    }
}


class Teacher extends Person {
   
    constructor(name:string){
        super(name)
    }

    dotution(numberofhours:number){
        console.log(`Number of hours of tution is ${numberofhours}`)
    }
}



class Student extends Person {
   
    constructor(name:string){
        super(name)
    }

    studytime(numberofhours:number){
        console.log(`Number of hours of study is ${numberofhours}`)
    }
}

//guard function

const isStudent = (user:Person)=>{
    return user instanceof Student;
}

const isTeacher = (user:Person)=>{
    return user instanceof Teacher
}

//this is the instance gurard

const getuserinfo = (user:Person) =>{

    if(isStudent(user)){
        user.studytime(5)
    }
    else if(isTeacher(user)){
        user.dotution(10)
    }
    else{
        user.getsleep(15)
    }

}



const s1 = new Student("borshan");
const t1 = new Teacher("hasan")

console.log(s1)