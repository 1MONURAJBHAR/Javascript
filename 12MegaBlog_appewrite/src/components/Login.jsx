import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {login as authStoreLogin} from '../store/authSlice'
import { Button, Input, Logo} from "./index"
import { useDispatch } from 'react-redux'
import authService from '../Appwrite/auth'
import { useForm } from "react-hook-form"

/**React & useState: for component state and rendering.
useNavigate: to redirect users after successful login.
useDispatch: to update global auth state in Redux.
authSlice: Redux slice for authentication.
authService: handles login and user data fetching (Appwrite backend).
react-hook-form: lightweight library for handling form inputs and validation.
Button, Input, Logo: custom UI components. */




/**A Redux slice is a piece (or “slice”) of the global Redux store that handles one specific feature — in this case, authentication.
Each slice typically contains:
Initial state
Reducers (functions that modify that state)
Actions (functions you can dispatch to trigger reducer */


function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");
  /**navigate() – used to redirect to / after login.
  dispatch() – used to update Redux auth state.
  useForm() – manages form input data and validation.
  useState() is used to update the state in redux store */

  const login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(authStoreLogin(userData));
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  /**Resets any previous error.
Calls authService.login(data) — logs in the user with email/password.
If login is successful:
Fetches the user data (getCurrentUser()).
Dispatches that user data to Redux store using authStoreLogin(userData).
Redirects to the home page (navigate("/")).
If it fails → catches the error and shows the message. */

  
  
  //The return part defines the login form UI.
  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        {/**Centers the form.  Adds padding, border, and rounded corners. */}
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>

        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h2>

        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign Up
          </Link>
        </p>

        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        {/**Uses handleSubmit(login) from "react-hook-form" to handle form submission and validation. */}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required: true,
                validate: {
                  matchPattern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                },
                //Uses regex validation to ensure valid email format.
              })}
            />
            <Input
              label="Password: "
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
              })}
            />
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;



/**| Part                         | Purpose                            |
   | ---------------------------- | ---------------------------------- |
   | `useForm()`                  | Handles form inputs and validation |
   | `authService.login()`        | Sends login request to Appwrite    |
   | `dispatch(authStoreLogin())` | Updates Redux auth state           |
   | `navigate("/")`              | Redirects user on success          |
   | `setError(error.message)`    | Shows errors on failure            |
   | `<Input>` & `<Button>`       | Custom reusable UI components      |
 */

/****************************************************************************************************************************************************** */


   /**What is a Redux Slice?
A Redux slice is a piece (or “slice”) of the global Redux store that handles one specific feature — in this case, authentication.
Each slice typically contains:
Initial state
Reducers (functions that modify that state)
Actions (functions you can dispatch to trigger reducers)

🪄 Example: authSlice.js
Here’s what a typical authSlice might look like in your project:
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userData: null,  // stores the logged-in user's data
  status: "idle",  // could be 'idle', 'loading', 'authenticated'
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.userData = action.payload;
      state.status = "authenticated";
    },
    logout: (state) => {
      state.userData = null;
      state.status = "idle";
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

⚙️ How It Works in Login.jsx
In your component:
import { login as authStoreLogin } from "../store/authSlice";


This imports the login action from your slice but renames it to authStoreLogin to avoid confusion with the local login function.
Then in the login logic:
if (userData) dispatch(authStoreLogin(userData));


Here’s what happens:
The user logs in successfully through authService.
The component fetches the user’s profile (userData).
It dispatches the Redux action:
dispatch(authStoreLogin(userData));


That calls the reducer login() inside your slice, updating the global state:

state.userData = userData;
state.status = "authenticated";


Now, the entire app knows a user is logged in — you can use this info to:
Show the user’s name or profile picture.
Protect private routes.
Display a “Logout” button.

🧩 Why Use Redux for Auth?
Because authentication state (logged in / logged out) needs to be shared across your app — for example:
Navbar showing user info
Protected routes
Conditional rendering (like showing “Sign In” vs “Dashboard”)
Using Redux centralizes this information, so you don’t have to pass props down manually. */