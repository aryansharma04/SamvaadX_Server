import express from "express";
import { ApolloServer } from "@apollo/server";
import bodyParser from "body-parser";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors"; // Add this
import { User } from "./user/index.js";
import JWTService from "../services/jwt.js";
export async function initServer() {
    const app = express();
    const graphqlServer = new ApolloServer({
        typeDefs: `

        ${User.types}

        type Query {
           ${User.queries}
        }

        `,
        resolvers: {
            Query: {
                ...User.resolvers.queries,
            },
        },
    });
    // Note: Always start the server before applying middleware
    await graphqlServer.start();
    // 1. CORS must be first
    // 2. express.json() must be second
    app.use(cors());
    app.use(express.json());
    // 3. Mount Apollo
    app.use("/graphql", expressMiddleware(graphqlServer, {
        //     context: async({req,res})=>{
        //     return {
        //         user: req.headers.authorization ? JWTService.decodeToken(req.headers.authorization.split("Bearer ")[1]!) : undefined
        //     }
        // }
        //above one is authenticating the google token with jwt,and hence giving error
        context: async ({ req }) => {
            const authHeader = req.headers.authorization;
            let user = undefined;
            if (authHeader && authHeader.startsWith("Bearer ")) {
                const token = authHeader.replace("Bearer ", "").trim();
                if (token) {
                    try {
                        user = JWTService.decodeToken(token);
                    }
                    catch (error) {
                        user = undefined;
                    }
                }
            }
            return { user };
        }
    }));
    return app;
}
//# sourceMappingURL=index.js.map