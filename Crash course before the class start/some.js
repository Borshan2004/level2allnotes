/*
!In JavaScript, .some() is an array method used to check if at least one element in an array meets a specific condition. Think of it as asking the question: "Is there any item in this list that matches my rule?"

How .some() Works
It looks through your array one by one.

If it finds one item that matches your rule, it immediately stops and returns true.

If it goes through the entire array and nothing matches, it returns false.


*/

const data1 = ["rahim", "karim"];
const data2 = ["manik","sakib","rahaman","karim"] 

//if it match with any name then it will return true otherwise false
const check_some = data1.some((name)=>data2.includes(name))
console.log(check_some)
