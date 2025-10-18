import { configureStore } from '@reduxjs/toolkit'

import authReducer from './authSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;



/*Why Use Redux for Auth?
Because authentication state (logged in / logged out) needs to be shared across your app — for example:
Navbar showing user info
Protected routes
Conditional rendering (like showing “Sign In” vs “Dashboard”)
Using Redux centralizes this information, so you don’t have to pass props down manually. */
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*Importing Dependencies
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'


configureStore → a helper from Redux Toolkit that simplifies the old createStore() process.
It automatically:
--> combines reducers
--> adds useful default middleware (like redux-thunk)
--> enables Redux DevTools by default
--> authReducer → this is the reducer function you exported from authSlice.js (export default authSlice.reducer;).
--> So you’re importing your auth slice’s reducer here to connect it to the Redux store.


🏗️ 2️⃣ Creating the Store
const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});


This line actually creates your central Redux store.
Let’s break down the reducer property:
🧱 reducer: { auth: authReducer }
The key (auth) becomes the "state field name" inside your Redux store.
The value (authReducer) is the function that manages that part of the state.

So your overall Redux state looks like this:

{
  auth: {
    status: false,
    userData: null
  }
}

✅ What Happens in Practice

When you dispatch:
dispatch(login({ userData: someUser }));


Redux will automatically:
Send the auth/login action to the store.
The authReducer will handle it.
The state will update like this:

{
  auth: {
    status: true,
    userData: someUser
  }
}


And when you dispatch:
dispatch(logout());


It resets back to:

{
  auth: {
    status: false,
    userData: null
  }
}

🚀 3️⃣ Exporting the Store
export default store;


You export the store so your React app can access it.
Usually, you use it in your root file (e.g., main.jsx or index.js):

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import store from "./store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);


This <Provider> makes the Redux store available to every component in your app.*/