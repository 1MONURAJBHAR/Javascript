import { useContext } from 'react'
import React from 'react'
import UserContext from '../context/userContext'
 
function profile() {

   const { user } = useContext(UserContext);  //This useContext from react will fetch data about "user" from "UserContext()"


    if (!user) return <div>please login</div>
    
    return <div>Welcome { user.username}</div>

}

export default profile
