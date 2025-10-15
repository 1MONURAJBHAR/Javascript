import { configureStore } from '@reduxjs/toolkit';

import todoReducer from '../features/todo/todoSlice';

export const store = configureStore({
    reducer: todoReducer
})


/**Let’s break it down step by step 👇
configureStore →
This is a special function provided by Redux Toolkit.
It helps you create a Redux store easily, without writing too much setup code.

todoReducer →
This is the piece of code (from your todoSlice) that tells Redux how to change the state when actions like adding or removing a todo happen.

store →
The store is like a big box that holds all the app’s data (state).
You can think of it as the brain of your app’s state — it remembers everything and tells components what to display.

Putting it together:
You import the reducer (todoReducer),
Give it to configureStore,
And export the store so other parts of your app can use it.

✅ In simple words:
This code creates and exports a Redux store that uses your todoReducer to manage all todo-related data in your app. */