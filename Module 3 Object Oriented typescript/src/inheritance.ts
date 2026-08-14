class Parent{

    name:string;
    age:number;
    address:string;

    constructor(name:string,age:number,address:string){
        this.name=name;
        this.age= age;
        this.address=address
    }

    getSleep(numberofslppe:number){
        console.log(`${this.name} eto ${numberofslppe}fhonta gumai`)
    }


    
}

class Student extends Parent{}


const s1 = new Student("Borshan",20,"Dhaka")
s1.getSleep(15)


class Teacher extends Parent{
    designation : string;

    constructor(name:string,age:number,address:string,designation:string){

        super(name,age,address)
        this.designation=designation

    }

    TimeforTution(totaltime:number){
        console.log(`Everyday tution time :${totaltime}`)
    }
}


const teacter1 = new Teacher("hasna",35,"khulna","senior");

teacter1.TimeforTution(20)