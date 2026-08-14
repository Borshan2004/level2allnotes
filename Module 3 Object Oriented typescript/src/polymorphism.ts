//if one class smae method work other way in the another class is called polymorphism

//when you do the work of the polymorphism you have to maintain a same structure

class Shape{

    getArea=()=>{
        return 0;
    }
}

class Circle extends Shape{

    radius:number;

    constructor(radius:number){
        super();
        this.radius=radius;
    }

    getArea=()=>{
        return Math.PI*this.radius*this.radius;
    }

}


class Rantangle extends Shape{

    height:number;
    width:number;

    constructor(height:number,width:number){
        super();
        this.height=height;
        this.width=width;
    }

    getArea=()=>{
        return this.height*this.width;
    }

}


const getAFunction = (parms:Shape)=>{

    console.log(parms.getArea())

}


const s1 = new Shape();
const s2 = new Circle(5);
const s3 = new Rantangle(10,20)

getAFunction(s1)
getAFunction(s2)
getAFunction(s3)
