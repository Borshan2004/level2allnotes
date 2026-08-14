const  data = [
  {
    "brand": "iPhone",
    "model": "iPhone 17 Pro Max",
    "rating": 4.9,
    "category": "phone"
  },
  {
    "brand": "iPhone",
    "model": "iPhone 17",
    "rating": 4.5,
    "category": "phone"
  },
  {
    "brand": "Samsung",
    "model": "Galaxy S26 Ultra",
    "rating": 4.8,
    "category": "phone"
  },
  {
    "brand": "Samsung",
    "model": "Galaxy A57 5G",
    "rating": 4.2,
    "category": "phone"
  },
  {
    "brand": "Mi",
    "model": "Xiaomi 15 Ultra",
    "rating": 4.7,
    "category": "phone"
  },
  {
    "brand": "Mi",
    "model": "Xiaomi 14 Pro",
    "rating": 4.6,
    "category": "phone"
  },
  {
    "brand": "Redmi",
    "model": "Redmi Note 15 Pro 5G",
    "rating": 4.4,
    "category": "phone"
  },
  {
    "brand": "Redmi",
    "model": "Redmi Note 14 Pro+",
    "rating": 4.3,
    "category": "phone"
  },
  {
    "brand": "OnePlus",
    "model": "OnePlus 15",
    "rating": 4.7,
    "category": "phone"
  },
  {
    "brand": "OnePlus",
    "model": "OnePlus Nord 6",
    "rating": 4.1,
    "category": "phone"
  }
];

const result = data.filter((phone)=>phone.brand === "iPhone").sort((a,b)=>b.rating-a.rating).map((model)=>
    {
        return model.model
    });

console.log(result);


const number = [40,100,20,630,20];

const sortnumber = number.sort((a,b)=>a-b);

console.log(sortnumber);


const fruits = ["banana","apple","Cake","Rice","milk"]

const sortfruits = fruits.sort((a,b)=>a.localeCompare(b));
console.log(sortfruits);

const arr =[10,2,3,[1,2,3]];

const flat = arr.flat(Infinity);
console.log(flat);

const tagfrompost = [
    ["JavaScript", "Programming", "Web Development"],
    ["Python", "Data Science", "Machine Learning"],
    ["Java", "Android Development", "Spring Framework"]
]

const flat2 = new Set(tagfrompost.flat(Infinity));
console.log(flat2);