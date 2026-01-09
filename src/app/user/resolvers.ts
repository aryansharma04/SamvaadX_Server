import axios from 'axios'  //for api calls
import { prismaClient } from '../../clients/db/index.js';
import JWTService from '../../services/jwt.js';
import type { GraphqlContext } from '../../interfaces.js';
import { Prisma } from "@prisma/client";
interface GoogleTokenResult{
    iss?: string;
    nbf?: string;
    aud?: string;
    sub?: string;
    email?: string;
    email_verified?: string;
    azp?: string;
    name?: string;
    picture?: string;
    given_name?: string;
    family_name?: string;
    iat?: string;
    exp?: string;
    jti?: string;
    alg?: string;
    kid?: string;
    typ?: string;
} 

const queries = {

    verifyGoogleToken: async (parent: any , { token }: {token: string}) => {
        //you will give me google token
        //i will ask google,who is this
        const googleToken = token;
        const googleOauthURL = new URL('https://oauth2.googleapis.com/tokeninfo');
        googleOauthURL.searchParams.set('id_token',googleToken)

        const {data} = await axios.get<GoogleTokenResult>(googleOauthURL.toString(), {   //this is an api call to the google server
            responseType: 'json'
        })
        
        //above code is for api calling to Google Server
        //below is as user is trying to sign in,we will check if the user is already in the database or not.If not we need to create it in the Database

        const email = data.email;

        if (!email) {
            throw new Error("Google token did not return an email");
        }

        const firstName = data.given_name ?? "";
        const lastName = data.family_name ?? "";
        const profileImageURL = data.picture ?? "";

        const user = await prismaClient.user.findUnique({
            where: { email:email },
        });

        if (!user) {
            await prismaClient.user.create({
                data: {
                    email,              
                    firstName,           
                    lastName,            
                    profileImageURL,     
                }as unknown as Prisma.UserCreateInput,
            });
        }

        const userInDB = await prismaClient.user.findUnique({where: { email: email }});
        if(!userInDB) throw new Error('User with email not found');
        const userToken = await JWTService.generateTokenForUser(
            userInDB
        );

        return userToken;

    },

    
  
    getCurrentUser: async(parent: any, args: any, ctx: GraphqlContext) =>{
        
        const id = ctx.user?.id;
        if(!id)return null;

        const user = await prismaClient.user.findUnique({where: {id}});
        console.log("CTX USER:", ctx.user);
        return user;
    },

   
};

export const resolvers = {queries};