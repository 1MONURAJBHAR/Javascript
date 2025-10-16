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
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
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
      // Depending on your Appwrite version, this might be createEmailPasswordSession
      return await this.account.createSession(email, password);
    } catch (error) {
      throw error;
    }
  }
  /**Creates a session for the given email & password.
A session means: the user is now logged in, and Appwrite gives a secure token to keep them signed in. */

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("Appwrite service :: getCurrentUser :: error", error);
    }
    return null;
  }
  /**Returns the current user’s details (like name, email, ID, etc.).
If no one is logged in → returns null */

  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      console.log("Appwrite service :: logout :: error", error);
    }
  }
}
//Logs out the user by deleting all active sessions (like clearing cookies or tokens).


const authService = new AuthService();
export default authService;
/**Creates one ready-to-use instance of AuthService.
You can now import and use it anywhere in your app like: */