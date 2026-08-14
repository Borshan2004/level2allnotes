//function 
//arrow function , normal function

function addNormal(a:number,b:number):number{
    return a+b;
}

addNormal(23,34);

const addArrow = (a:number,b:number):number=>{
    return a+b;
}

addArrow(23,34)


const poorWallet ={
    name:"Borshan",
    balance:0,
    addMoney(balance:number){

        const totalbalance = this.balance+=balance;
        return totalbalance;

    }

}

poorWallet.addMoney(10);
console.log(poorWallet)

const numarray:number[] = [1,2,3,4,5]

const looponarrray = numarray.map((n:number):number=>n*n)
console.log(looponarrray)