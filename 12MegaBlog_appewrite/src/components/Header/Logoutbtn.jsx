import React from 'react';
import { useDispatch } from 'react-redux';
import {logout} from '../../store/authSlice'
import authService from '../../Appwrite/config'

/*React — for creating the component.
useDispatch — a Redux hook to send actions to the store.
logout — an action (from authSlice) that resets user data in the Redux store.
authService — your Appwrite helper that handles user authentication (login/logout, etc).*/



/**What this file does
This component:
Shows a Logout button on the screen.
When clicked, it:
Logs the user out from Appwrite (your backend service).
Updates Redux state to mark the user as logged out. */


function LogoutBtn() {
  const dispatch = useDispatch();
  /**Creates a React component called LogoutBtn.
  dispatch() is used to tell Redux when something happens (like logout). */

  const logoutHandler = () => {
    authService
      .logout()
      .then(() => {
        dispatch(logout());
      })
      .catch((error) =>
        console.log("Error happened while logout in file Logoutbtn", error)
      );
  };

  /**logoutHandler is a function that runs when the user clicks the button.
     It calls authService.logout() — this contacts Appwrite to log the user out on the server.
     When logout is successful → Redux is updated using dispatch(logout()), which clears user info.
     If an error occurs → it prints an error message in the console. */

  return (
    <button
      className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
      onClick={logoutHandler}
    >
      Logout
    </button>
  );
}
/**Renders a styled Logout button.
onClick={logoutHandler} → runs the logout process when clicked.
Tailwind CSS classes add styling:
px-6 py-2 → padding
hover:bg-blue-100 → light blue background on hover
rounded-full → makes button edges round */



export default LogoutBtn
//Makes the component available for import elsewhere (like in Header.jsx). 

/*| Step | What Happens                                                               |
  | ---- | -------------------------------------------------------------------------- |
  | 1️⃣  | You click the **Logout** button.                                           |
  | 2️⃣  | The app calls `authService.logout()` → logs you out from Appwrite.         |
  | 3️⃣  | Redux `dispatch(logout())` updates app state (you’re now logged out).      |
  | 4️⃣  | The UI updates automatically (for example, Login/Signup buttons reappear). |
*/