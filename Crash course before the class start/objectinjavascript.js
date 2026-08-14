//this. -> indicate the inner of the calls element 
//and the other thing is indicate the outerwoard coming things

class counter {
    constructor(count){
        this.count=count
    }

    add(amount){
        this.count=this.count+amount
    }

    printf(){
        console.log(this.count)
    }
}

const counter1 = new counter(5)

counter1.add(6)
counter1.printf();