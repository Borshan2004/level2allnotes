import type { JwtPayload } from "jsonwebtoken";

// this is for the using of the req.user = decodated
//ata use kora hoy req a  ata save korara jono

declare global{
    namespace Express {
        interface Request {
            user?: JwtPayload
        }
    }
}