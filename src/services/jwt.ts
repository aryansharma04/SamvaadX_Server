import JWT from 'jsonwebtoken';
import {prismaClient} from "../clients/db/index.js";
const JWT_SECRET = "$uper@1234.";
import type { User } from "@prisma/client";


class JWTService{
    public static generateTokenForUser(user: User){
        
        const payload = {
            id: user?.id,
            email: user?.email,
        };
        
        const token = JWT.sign(payload,JWT_SECRET);
        return token;

    }
}

export default JWTService;