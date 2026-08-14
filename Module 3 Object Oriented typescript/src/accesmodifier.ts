// when we use the private then we can not exces the elemtnt 
// in the instance we can access that only in the class

class BankAcount{

    public readonly userId :number;
    protected userName:string;
    private userBalance:number;

    constructor(userId:number,userName:string,userBalance:number){

        this.userId = userId
        this.userName = userName
        this.userBalance = userBalance
    }

    addmoeny(money:number){
        this.userBalance=this.userBalance+money
    }
}

//to work with private property you need to use funcion 


const borshan = new BankAcount(25,"Andrio",1520)

borshan.addmoeny(30);

console.log(borshan)

//if we derive parent class to child class and in that 
//child class we need that  parent class child proprerty private property  in the children then we need to use the protected 

class Student extends BankAcount{
    //here we use the protected 
    //but this can not be use in the instancee
    test(){
        this.userName
    }
}