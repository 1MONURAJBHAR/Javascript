import React from "react";
import UserContext from "./userContext"; 

const UserContextProvider = ({ children }) => {
    const [user, setUser] = React.useState(null)   //This "user" will get the data about user from login page
    return (
        <UserContext.Provider value={{ user, setUser }}>  {/**This userContext.Provider will provide the "value={{user,setUser}}" inside all the children components, we can access this as "const {user or setUser} = useContext(UserContext)" */}
            
         {children}

        </UserContext.Provider>
    )
}

export default UserContextProvider;

/**Concept: What is Context in React?
React Context is used to share data between components without passing props manually at every level.
For example:

You can store user login info, theme (light/dark), or language settings in context and access them anywhere in your app.
🧩 Line-by-Line Explanation
1️⃣
import UserContext from "./userContext";


You are importing the context object that was probably created using:
import { createContext } from "react";
const UserContext = createContext();
export default UserContext;


This UserContext is like a container that holds shared data.

2️⃣
const [user, setUser] = React.useState(null);
You are creating a state named user inside the provider:
user → current user data (initially null because user is not logged in yet)
setUser → function to update the user (for example, after login)

3️⃣
<UserContext.Provider value={{ user, setUser }}>
    {children}
</UserContext.Provider>


Here’s what happens:
You wrap your app (or part of it) inside UserContext.Provider.
The value prop defines what data is shared through this context.
→ You’re sharing both user and setUser.

{children} means all the nested components inside this provider will have access to that context.

Example usage:

<UserContextProvider>
   <App />   {/* App (and all components inside it) can access user & setUser }*//*
</UserContextProvider>

📥 Accessing Context in Other Components
In any component inside this provider, you can use the data like this:

import React, { useContext } from "react";
import UserContext from "./userContext";

const Profile = () => {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      {user ? (
        <h3>Welcome, {user.name}</h3>
      ) : (
        <button onClick={() => setUser({ name: "Monu" })}>Login</button>
      )}
    </div>
  );
}; 



| Concept               | Meaning                                       |
| --------------------- | --------------------------------------------- |
| `createContext()`     | Creates a global data container               |
| `Provider`            | Makes data available to all nested components |
| `useContext()`        | Allows components to read/update context data |
| `UserContextProvider` | Your custom wrapper that manages user state   |
*/