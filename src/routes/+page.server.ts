import type { PageServerLoad } from "./$types";
import { db, EJSON } from "#lib/mongo.js";


export const load: PageServerLoad = async () => {
    const list = await db.collection("todos").find({}).toArray();

    return {
        hmwk: EJSON.serialize(list)
    };
};