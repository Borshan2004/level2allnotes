import path from "path"
import fs from "fs"

//this is the absoulte path
const filePath = path.join(process.cwd(), "./src/database/db.json")

export const readProduct = () => {

    // console.log(process.cwd())

    // console.log(filePath)

    const products = fs.readFileSync(filePath, "utf-8")

    //data is taking to string to object
    /**
    When you use fs.readFileSync(filePath, "utf-8"), Node.js reads your products.json file as one giant string of text. Even though it looks like an object or array in your code editor, to the computer, it's just a long sequence of characters.
    Here is why JSON.parse() is necessary right before the return: 
    */

    return JSON.parse(products)

}


export const insertProduct = (payload: any) => {

    // in the data base the data will be only in string
    fs.writeFileSync(filePath,JSON.stringify(payload));

}