import React, { useState, useContext } from 'react';
import UserContext from "../context/userContext";

function login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext); //This useContext from react will provide the function setUser to update the user profile via UserContext

  const handleSubmit = (e) => {
    e.preventDefault();   //Stops reloading of page
    setUser({ username, password });  //This will set the username & password to "user" in "userContextProvider"
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
      />
      {"  "}
      <input
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default login
