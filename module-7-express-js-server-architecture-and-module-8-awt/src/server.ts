import app from "./app"
import config from "./config"
import { initDB } from "./db"

const main = () => {
    // this is the main thing of the server and when the server will run the database work start then
    initDB()
    app.listen(config.ports, () => {
        console.log(`Example app listening on port ${config.ports}`)
    })
}
//after instaling the typescript
//we must install the tsx -D in the and set the 
//config dev , build,start 

main()