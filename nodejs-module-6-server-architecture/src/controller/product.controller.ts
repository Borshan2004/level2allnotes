import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/product.service";
import type { Tproduct } from "../types/product.types";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController = async (req: IncomingMessage, res: ServerResponse) => {

    const url = req.url;
    const method = req.method;

    const urlParts = url?.split("/");
    const id = urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null;
    // console.log("actual id number is ",id);



    if (url === '/products' && method === 'GET') {

        const product = readProduct()

        // res.writeHead(200, { "content-type": "application/json" });
        // res.end(JSON.stringify({ message: "product retrived successfully", data: product }))
        sendResponse(res,200,true,"product retrived successfully",product)

    }
    else if (method === "GET" && id !== null) {
        const products = readProduct();

        const productid = products.find((a: Tproduct) => a.id === id)
        // console.log(productid)

        if (!products) {
            // res.writeHead(200, { "content-type": "application/json" });
            // res.end(JSON.stringify({ message: "product not found", data: products }))
            sendResponse(res,400,true,"product not found",products)
            return
        }

        // res.writeHead(200, { "content-type": "application/json" });
        // res.end(JSON.stringify({ message: "product retrived successfully", data: productid }))
         sendResponse(res,200,true,"product retrived successfully",productid)
    }
    else if (method === "POST" && url === "/products") {

        const body = await parseBody(req);
        // const bodyparse = JSON.parse(body)

        const products = readProduct();

        const newProduct = {
            id: Date.now(),
            ...body
        }

        products.push(newProduct);
        insertProduct(products)




        // res.writeHead(200, { "content-type": "application/json" });
        // res.end(JSON.stringify({ message: "product retrived successfully" }))
         sendResponse(res,200,true,"product retrived successfully")

    }
    else if (method === "PUT" && id !== null) {

        const body = await parseBody(req);

        const products = readProduct();

        const index = products.findIndex((p: Tproduct) => p.id === id)

        if (index < 0) {

            // res.writeHead(400, { "content-type": "application/json" });
            // res.end(JSON.stringify({ message: "product not found", data: null }))
            return  sendResponse(res,400,true,"product not found",null)
        }

        //this is the main part of the update

        products[index] = {

            id: products[index].id,
            ...body
        }

        insertProduct(products);

        // res.writeHead(200, { "content-type": "application/json" });
        // res.end(JSON.stringify({ message: "product updated successfully", data: products }))

        sendResponse(res,200,true,"product updated successfully",products)

    }
    else if (method === "DELETE" && id !== null) {
        const body = await parseBody(req);

        const products = readProduct();

        const index = products.findIndex((p: Tproduct) => p.id === id)

        if (index < 0) {

            // res.writeHead(200, { "content-type": "application/json" });
            // res.end(JSON.stringify({ message: "product not found", data: null }))
            
            return  sendResponse(res,400,true,"product not found",null)
        }

        products.splice(index, 1);
        insertProduct(products);

        // res.writeHead(200, { "content-type": "application/json" });
        sendResponse(res,200,true,"product deleted ",null)



    }



}