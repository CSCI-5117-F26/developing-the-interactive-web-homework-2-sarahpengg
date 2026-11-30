import { betterAuth } from "better-auth";
import { db, mongo_client } from "./mongo";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import {
    VERCEL_CLIENT_ID,
    VERCEL_CLIENT_SECRET,
   BETTER_AUTH_SECRET,
    BETTER_AUTH_URL,
} from "$app/env/private";

export const auth = betterAuth({
   secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },
    socialProviders: {
        vercel: {
            clientId: VERCEL_CLIENT_ID,
            clientSecret: VERCEL_CLIENT_SECRET,
        },
    },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  }
});