//static the thing that does not change 

//dynamic -> the thing that changes countinously


class Counter{
    static count:number=0;
    
    increment(){
        return Counter.count=Counter.count+1;
    }

    static decrement(){
        return Counter.count=Counter.count-1;
    }
}

const c1 = new Counter();

c1.increment()
console.log(c1.increment())


const c2 = new Counter();

console.log(Counter.decrement())
console.log(Counter.decrement())
