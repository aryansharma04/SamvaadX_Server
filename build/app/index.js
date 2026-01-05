import express from "express";
import { ApolloServer } from "@apollo/server";
import bodyParser from "body-parser";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors"; // Add this
import { User } from "./user/index.js";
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
    app.use("/graphql", expressMiddleware(graphqlServer));
    return app;
}
//# sourceMappingURL=index.js.map