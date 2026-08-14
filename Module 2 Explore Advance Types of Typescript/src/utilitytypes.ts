type Product = {
    id:number;
    name:string;
    price:string;
    stock:number;
    color?:string;
}

type ProductSummary = Pick<Product,'id'|'price'|'stock'>


type Productwithoutstock = Omit<Product,'stock'>

type Alltheproduct = Required<Product>

type Alltheinforamtionwilloptional = Partial<Product>


type Readonlytype = Readonly<Product>


//this is an empty  array and the left is always the value of string and right is anything
const emptyobjvalue: Record<string ,unknown> ={}