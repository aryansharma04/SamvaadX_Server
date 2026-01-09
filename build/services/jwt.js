import JWT from 'jsonwebtoken';
import { prismaClient } from "../clients/db/index.js";
const JWT_SECRET = "$uper@1234.";
class JWTService {
    static generateTokenForUser(user) {
        const payload = {
            id: user?.id,
            email: user?.email,
        };
        const token = JWT.sign(payload, JWT_SECRET);
        return token;
    }
    static decodeToken(token) {
        try {
            return JWT.verify(token, JWT_SECRET);
        }
        catch (error) {
            return null;
        }
    }
}
export default JWTService;
//# sourceMappingURL=jwt.js.map