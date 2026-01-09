import JWT from 'jsonwebtoken';
import {prismaClient} from "../clients/db/index.js";
const JWT_SECRET = "$uper@1234.";
import type { User } from "@prisma/client";
import type { JWTUser } from '../interfaces.js';


class JWTService{
    public static generateTokenForUser(user: User){
        
        const payload: JWTUser = {
            id: user?.id,
            email: user?.email,
        };
        
        const token = JWT.sign(payload,JWT_SECRET);
        return token;

    }

    public static decodeToken(token:string){
        try {
            
            return JWT.verify(token, JWT_SECRET) as JWTUser;
            
        } catch (error) {
            return null;
        }
    }


}

export default JWTService;