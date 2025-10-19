import './App.css'
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import authService from './Appwrite/auth';
import { login, logout } from "./store/authSlice";
import { Footer, Header } from './components';
import { Outlet } from 'react-router-dom';

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  /**loading keeps track of whether the app is checking the user session.
Initially true → You don’t want to render the app until you know if the user is logged in or not.
dispatch gives you access to Redux’s dispatch() so you can call dispatch(login(...)) or dispatch(logout()) */

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }));
        } else {
          dispatch(logout());
        }
      })
      .catch((error) =>
        console.log("Something Error happened in getCurrentUser", error)
      )
      .finally(() => setLoading(false));
  }, []);

  /**Runs once when the app first loads ([] dependency array).
Calls authService.getCurrentUser() → this contacts Appwrite’s /account endpoint.

If a user is logged in:
userData will contain details like email, name, etc.
dispatch(login({ userData })) updates Redux state:

state.auth = {
  status: true,
  userData: { name: ..., email: ... }
}


If no user is logged in:
dispatch(logout()) resets Redux auth state.
.finally(() => setLoading(false)) → stops the loading screen after request completes.
✅ This ensures your app always knows if a user session exists when it starts.*/

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className="w-full block">
        <Header />
        <main> <Outlet/> </main>
        <Footer />
      </div>
    </div>
  ) : null;
}

/**While loading is true, the app returns null → nothing renders.
Once loading becomes false, the app layout renders (Header, main, Footer).
The comment { //Todo: <Outlet/> } suggests that you plan to add React Router later. */


export default App
//This makes your App component usable in main.jsx, where you wrap it with Redux <Provider> and possibly a <BrowserRouter>.






















/**Explanation:
React, useState, useEffect → For React component logic and lifecycle management.
useDispatch → Redux hook used to send (dispatch) actions to the store.
authService → Your Appwrite authentication helper (handles login, logout, getCurrentUser).
{ login, logout } → Actions you created in authSlice.js.
{ Footer, Header } → Your layout components.
 */