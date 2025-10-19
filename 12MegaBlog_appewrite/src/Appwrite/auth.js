/**this is our Appwrite authentication service, written in JavaScript (ES modules), 
 * which acts as a bridge between our React app and Appwrite backend. */


import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

/**Client, Account, and ID come from Appwrite’s SDK:
Client: connects your app to Appwrite’s backend.
Account: handles login/signup/logout.
ID: helps create unique IDs for new users. */



export class AuthService {
  client = new Client();
  account;
  /**It creates an Appwrite Client.
Declares an Account object (will be created later). */

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.account = new Account(this.client);
  }
  /**Connects the Appwrite SDK to your specific Appwrite server (appwriteUrl) and project (projectId).
Creates an Account instance tied to that client.
Think of this as “logging in” your app to Appwrite, so it knows where to send requests. */

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create({
        userid: ID.unique(),
        email,
        password,
        name
      });
      if (userAccount) {
        //userAccount is an object which contains many info about user.
        // Automatically log in after signup
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.error("Account creation failed:", error);
      throw error;
    }
  }
  /**Creates a new user with unique ID, email, password, and name.
If successful, it automatically logs them in.
If something fails, it throws the error.
💡 ID.unique() — generates a random user ID automatically. */

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession({
        email,
        password,
      });
    } catch (error) {
      console.log("Appwrite service :: login :: error", error);
      throw error;
    }
  }

  /**Creates a session for the given email & password.
A session means: the user is now logged in, and Appwrite gives a secure token to keep them signed in. 

*/

  async getCurrentUser() {
    try {
      const user = await this.account.get();
      return user;
    } catch (error) {
      if (error.code === 401) {
        console.log("User not logged in");
        return null;
      }
      console.error("Appwrite service :: getCurrentUser :: error", error);
      throw error; // rethrow other errors
    }
  }

  /**Returns the current user’s details (like name, email, ID, etc.).
If no one is logged in → returns null */

  
  async logout() {
    try {
     return await this.account.deleteSessions("current");
    } catch (error) {
      console.log("Appwrite service :: logout :: error", error);
      throw error;
    }
  }
}
//Logs out the user by deleting all active sessions (like clearing cookies or tokens).




const authService = new AuthService();
export default authService;
/**Creates one ready-to-use instance of AuthService.
You can now import and use it anywhere in your app like: */



///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/***The Function
async login({ email, password }) {
  try {
    return await this.account.createSession(email, password);
  } catch (error) {
    throw error;
  }
}


This is an async function — meaning it performs an asynchronous (promise-based) operation — in this case, logging in a user using Appwrite.

🔹 What it does
this.account.createSession(email, password) is an Appwrite method that:
Sends the user’s email and password to the Appwrite server.
If the credentials are correct ✅ → Appwrite creates a session (i.e., logs the user in).
If they’re incorrect ❌ → Appwrite throws an error.


🔹 What it returns
If login is successful, it returns a session object that looks like this (example):

{
  "$id": "unique_session_id",
  "userId": "unique_user_id",
  "expire": "2025-10-18T09:32:45.000Z",
  "ip": "192.168.0.1",
  "osCode": "Windows",
  "clientCode": "browser",
  "provider": "email",
  "providerUid": "user@example.com",
  "providerAccessToken": null,
  "providerRefreshToken": null
}


👉 This session object confirms that the user is now authenticated (logged in).
You can use it to:
Store login state in Redux or Context API
Access protected resources
Display user-specific data

🔹 If login fails
If credentials are wrong or Appwrite can’t connect, it goes to the catch block:

catch (error) {
  throw error;
}


That means the function throws the same error upward — so the component that called login() can handle it.
For example:

try {
  const session = await authService.login({ email, password });
  console.log("Logged in:", session);
} catch (err) {
  console.error("Login failed:", err.message);
}

✅ In Simple Words
login() tries to create a session in Appwrite using the provided email and password.
If successful → returns a session object (user is logged in).
If it fails → throws an error you can catch and show to the user. */