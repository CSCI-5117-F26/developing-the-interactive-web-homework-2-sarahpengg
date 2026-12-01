import type { PageServerLoad } from "./$types";
import { redirect } from "@sveltejs/kit";
import { db, EJSON } from "#lib/mongo.js";
import { ObjectId } from "mongodb";

const dbtodos = await db.collection("todos");

export const load: PageServerLoad = async ({locals}) => {
    //@ts-ignore
    if (!locals.user) {
        redirect(303, "/");
    }

    const userTodos = await db.collection("todos").findOne({
        //@ts-ignore
        userId: locals.user.id
    });

    let activeTodos = [];

    if (userTodos) {
        for (const todo of userTodos.todos) {
            if (todo.done === false) {
                activeTodos.push(todo);
            }
        }
    }
    activeTodos = activeTodos.toReversed();
    return {
        //@ts-ignore

        name: locals.user.name,
        todos: EJSON.serialize(activeTodos)
    };
};
export const actions = {
  
    complete: async ({request, locals}) => {
        //@ts-ignore
        if (!locals.user) {
        redirect(303, "/");
    }
    const data = await request.formData();
    const id = data.get("id");

    console.log(data)
    await dbtodos.updateOne(
            {
                //@ts-ignore
                userId: locals.user.id,
                "todos.id": new ObjectId(id)
            },
            {
                $set: {
                    "todos.$.done": true
                }
            }
        );

        
    }
};