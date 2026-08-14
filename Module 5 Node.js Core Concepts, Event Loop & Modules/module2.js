const a = require('./module1')
console.log(a);

const {f1:add,f2:sub} = require('./utility')

console.log(add(5,2))
console.log(sub(10,2))
