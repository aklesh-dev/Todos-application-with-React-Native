import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getTodos = query({
  // Defining an asynchronous handler function that takes a context parameter
  handler: async (ctx) => { 
    const todos = await ctx.db.query("todos") // Querying the "todos" table from the database
      .order("desc") // Ordering the results in descending order
      .collect(); // Collecting the results into an array
    return todos; // Returning the array of todos
  },
});

export const addTodo = mutation({
  args: { text: v.string() }, // Defining the argument 'text' as a string
  handler: async (ctx, args) => { // Defining an asynchronous handler function that takes context and arguments
    const todoId = await ctx.db.insert("todos", { // Inserting a new todo into the "todos" table
      text: args.text, // Setting the text of the new todo to the provided argument
      isCompleted: false, // Initializing the isCompleted status to false
    });

    return todoId; // Returning the ID of the newly created todo
  },
});

export const toggleTodo = mutation({
  args: { id: v.id("todos") }, // Defining the argument 'id' as an ID for the "todos" table
  handler: async (ctx, args) => { // Defining an asynchronous handler function that takes context and arguments
    const todo = await ctx.db.get(args.id); // Retrieving the todo with the given ID from the database
    if (!todo) throw new ConvexError("Todo not found!"); // Throwing an error if the todo is not found

    await ctx.db.patch(args.id, { // Updating the todo with the given ID
      isCompleted: !todo.isCompleted // Toggling the isCompleted status
    });
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") }, // Defining the argument 'id' as an ID for the "todos" table
  handler: async (ctx, args) => { // Defining an asynchronous handler function that takes context and arguments
    await ctx.db.delete(args.id); // Deleting the todo with the given ID from the database
  }
});


export const updateTodo = mutation({
  args: {
    id: v.id("todos"),
    text: v.string(),
  },
  handler: async(ctx, args) => {
    await ctx.db.patch(args.id, {
      text: args.text
    });
  },
});

export const clearAllTodos = mutation({
  handler: async(ctx) => {
    const todos = await ctx.db.query("todos").collect();

    // Delete all todos
    for(const todo of todos) {
      await ctx.db.delete(todo._id);
    }

    return {deletedCounts: todos.length}
    
  }
});