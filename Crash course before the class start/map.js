// !limitation of the object 
//!for key, we can store the object , we have to use string or symbol as key
//!for value we can store any type of data

// use of the map

const course1 = {name : "JavaScript"};
const course2 = {name : "Python"};

const map = new Map();

//here  argument one is taken as key and argument two is taken as value
map.set(course1,{course:"development"});
map.set(course2,{course: "programming"});

//  map.delete(course1);
// console.log(map.has(course1)); // false
// console.log(map.has(course2)); // true 

// map.forEach((value,key)=>(key.name='Borshan' + " " +key.name));

console.log([...map.keys()]); // [ { name: 'Borshan JavaScript' }, { name: 'Borshan Python' } ]
console.log([...map.values()]); // [ { course: 'development' }, { course: 'programming' } ]

console.log(map);

console.log(map.entries()); // [ [ { name: 'Borshan JavaScript' }, { course: 'development' } ], [ { name: 'Borshan Python' }, { course: 'programming' } ] ]

// ? hello this is borshan
// ! Important
// ? Question
// TODO: Task
// * Highlight

// * hello