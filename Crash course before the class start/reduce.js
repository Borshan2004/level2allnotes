//! reduce is used  to sum all the elements of an array and return a single value. It takes a callback function as an argument, which is executed on each element of the array, along with an optional initial value.

const carditems = [
    { id: '1', name: 'apple', price: 10, quantity: 2 },
    { id: '2', name: 'banana', price: 10, quantity: 5 },
    { id: '3', name: 'orange', price: 10, quantity: 3 },
    { id: '4', name: 'grapes', price: 10, quantity: 1 },
    { id: '5', name: 'mango', price: 10, quantity: 4 }
]

const subtotal = carditems.reduce((acc, item) => {

    return acc + item.price * item.quantity
}, 0)

// console.log(subtotal);


const players = [
    { id: '1', name: 'player1', score: 10 },
    { id: '2', name: 'player2', score: 20 },
    { id: '3', name: 'player3', score: 330 },
    { id: '4', name: 'player4', score: 40 },
    { id: '5', name: 'player5', score: 50 }
]

const bestScorer = players.reduce((best, player) => {
    if (best.score > player.score) {
        return best;
    }
    return player;
}, players[0])

// console.log(bestScorer);


//work with a lookup table

const postArray = [
    { id: 'p-041', title: 'post1', authorId: '1' },
    { id: 'p-042', title: 'post2', authorId: '2' },
    { id: 'p-043', title: 'post3', authorId: '1' },
    { id: 'p-044', title: 'post4', authorId: '3' },
    { id: 'p-045', title: 'post5', authorId: '2' }
]

//when i use the look up table i can easily find the author name by using the authorId
//because then it work as a  object and i can easily find the author name by using the authorId
//i dont need to go through the whole array to find the author name

//Todo: at  the beginning when we first use the loopup table at that time we have to use the o(n) notation but after making the loopup table then we can use that and can make the notaion to the constant time o(1)

//? In the context of the .reduce() method, post represents the individual item currently being processed from your postArray.
//? This is where the magic happens. This line is using Square Bracket Notation to dynamically create a key inside your accumulator object (table).

const lookupTable = postArray.reduce((table, post) => {
    table[post.id] = post;
    return table;
}, {})

console.log(lookupTable)

for (let post in lookupTable) {
    console.log(lookupTable[post])
}

//!here first we made the post id as a key by putting this on the table of the ruduce 
//! for this when i use that it automitically work as a key 





const sales = [
    { category: "Electronics", item: "Laptop", price: 1200, quantity: 1 },
    { category: "Books", item: "JS Basics", price: 30, quantity: 2 },
    { category: "Electronics", item: "Mouse", price: 25, quantity: 2 },
    { category: "Home", item: "Chair", price: 150, quantity: 1 },
    { category: "Books", item: "React Deep Dive", price: 50, quantity: 1 },
    { category: "Electronics", item: "Keyboard", price: 80, quantity: 1 },
];





const SalesCounterCatagory = sales.reduce((table, item) => {

    const { category, price, quantity } = item;

    if (!table[category]) { //! this line say that is this cataory data is existing here 
        table[category] = {
            totalprice : 0,
            totalquantity : 0,
        }

    }

    table[category].totalprice+=price*quantity;
    table[category].totalquantity += quantity
    
    return table






}, {})

console.log(SalesCounterCatagory)

