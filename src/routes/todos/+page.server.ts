import type { PageServerLoad } from "./$types";
import { redirect } from "@sveltejs/kit";
import { db, EJSON } from "#lib/mongo.js";
import { ObjectId } from "mongodb";

const dbtodos = await db.collection("todos");

//@ts-ignore
export const load: PageServerLoad = async ({locals}) => {
    if (!locals.user) {
        redirect(303, "/");
    }

    const userTodos = await db.collection("todos").findOne({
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
    activeTodos.sort((a, b) => {
        return b.createdAt.getTime() - a.createdAt.getTime();
    });

    return {
        name: locals.user.name,
        todos: EJSON.serialize(activeTodos)
    };
};
export const actions = {
    //@ts-ignore
    add: async ({request, locals}) => {
        if (!locals.user) {
        redirect(303, "/"); }
        const data = await request.formData();
        const todotxt = data.get("todotxt");
        const addTodo = {
            id: new ObjectId(),
            todo: todotxt.trim(),
            done: false,
            time: new Date()
        }
         await dbtodos.updateOne(
            { userId: locals.user.id },
            {
                    //@ts-ignore
                $push: {
                    todos: addTodo
                }
            },
            { upsert: true }
        );

    },
    //@ts-ignore
    complete: async ({request, locals}) => {
        if (!locals.user) {
        redirect(303, "/");
    }
    const data = await request.formData();
    const id = data.get("id");
    await dbtodos.updateOne(
            {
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