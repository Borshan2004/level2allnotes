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

    //this is the setter
    // addmoeny(money:number){
    //     this.userBalance=this.userBalance+money
    // }


    // use the setter method

    set addmoeny(money:number){
        this.userBalance = this.userBalance + money;
    }


    //getter method

    get getMoney(){
        return this.userBalance;
    }
    //this is the getter
    // getThemoney(){
    //     return this.addmoeny;
    // }

}


//to work with private property you need to use funcion 


const borshan = new BankAcount(25,"Andrio",1520)

// borshan.addmoeny(30);
borshan.addmoeny = 50;

console.log(borshan)
console.log(borshan.getMoney)

