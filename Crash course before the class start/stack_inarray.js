//push , pop , peek

//last in first out


class Stack{

    constructor(){
        this.items=[];
    }


    push(value){
        this.items.push(value)
    }

    pop(){
        if(this.isEmpty()){
            return undefined
        }
        return this.items.pop();
    }

    peek(){
        if(this.isEmpty()){
            return undefined
        }
        return this.items[this.items.length-1]

    }

    isEmpty(){
        return this.items===0;
    }

    print(){
        console.log(this.items.slice().reverse().join('->'))
    }

}

const stack = new Stack()


// stack.push(5)
// stack.push(2)
// stack.push(4)
// stack.pop()
// stack.pop()
// console.log(stack.items)

stack.push(10)
stack.push(1)
stack.push(123)
stack.pop()
stack.pop()

stack.print()