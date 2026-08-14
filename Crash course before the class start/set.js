const set = new Set();
// we can not do duplicate in set
// it is automatically remove the duplicate value

set.add(1);
set.add(2);
set.add(3);
set.add(4);
set.add(5);
 
const rakim = {
    name: 'Rakim',
    age: 30
}

set.add(rakim);
// console.log(set);

const arr =  ["apple", "banana", "orange", "grape", "apple"];

const set2 = new Set(arr);

const set2toarray = Array.from(set2);

// console.log(set2.has("apple")); // true
console.log(set2.delete("apple")); // true
console.log(set2); // false
console.log(set2toarray); 


