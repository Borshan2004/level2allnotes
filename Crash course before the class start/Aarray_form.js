


const arr = Array.from({length:10}).fill(5)
console.log(arr);



const arr2 = Array.from({length:10},(_,i)=>i)
console.log(arr2);



const arr3 = Array.from([1,2,3,4],(value,i)=>value*value);
console.log(arr3);



const range = (start,end,step)=>Array.from({length:Math.ceil((end-start)/step)},(_,i)=>start+i*step)
console.log(range(0,10,2));


