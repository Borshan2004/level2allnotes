import dotenv from "dotenv";
import path from "path";

// this is connected the server with the addddress of the env
dotenv.config({
    path:path.join(process.cwd(),".env"),
});


const config = {
    connecting_string: process.env.CONNECTIONSTRING as string,
    ports: process.env.PORT,
    secret:process.env.JWT_SECRET,
    refreshtokenscret:process.env.JWT_REFRESHSECRET
}

export default config;
