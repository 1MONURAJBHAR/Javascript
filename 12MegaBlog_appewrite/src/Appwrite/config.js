/**This is our Appwrite Service class, which handles CRUD (Create, Read, Update, Delete) 
 * operations for your blog posts, as well as file uploads (images, etc.). */

/**This Service class is your bridge between your React app and Appwrite backend.
You use it to talk to your Appwrite database and storage instead of calling Appwrite directly everywhere.

It does 2 main things:
Database operations — create, read, update, delete posts
File storage operations — upload, delete, preview image files */


import conf from "../conf/conf.js";
import { Client, ID, Databases, Storage, Query } from "appwrite";


export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl) // Appwrite server URL
      .setProject(conf.appwriteProjectId); // Project ID

    this.databases = new Databases(this.client); // For database operations
    this.bucket = new Storage(this.client); // For file storage
  }

  /**This connects your app to your Appwrite project using:
conf.appwriteUrl → Appwrite server URL
conf.appwriteProjectId → Project ID

Then creates two objects:
databases → for handling collections & documents
bucket → for file uploads (images, etc.) */

  async createPost({ title, content, featuredImage, status, userId }) {
    const slug = title
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");
    //A slug is a URL-friendly version of a name or title.
    //It’s used to create clean, readable URLs for blog posts, pages, or items.
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollection,
        slug, //<-- url of a document inside database & in inside a collection.
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: createPost :: error", error);
      return false;
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollection,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
        }
      );
    } catch (error) {
      console.log("Appwrite service :: updatePost :: error", error);
      return false;
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollection,
        slug
      );
      return true;
    } catch (error) {
      console.log("Appwrite service :: deletePost :: error", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollection,
        slug
      );
    } catch (error) {
      console.log("Appwrite service :: getPost :: error", error);
      return false;
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollection,
        queries
      );
    } catch (error) {
      console.log("Appwrite serive :: getPosts :: error", error);
      return false;
    }
  }
  /**Update, Delete, Get, and List Posts
All these functions are straightforward:
updatePost() — edits existing document using slug
deletePost() — removes document
getPost() — gets a single post by slug
getPosts() — lists posts (default only “active” ones using Query.equal("status", "active")) */

  //file upload services

  async uploadFile(file) {
    try {
      return await this.bucket.createFile(
        conf.appwriteBucket,
        ID.unique(),
        file,
        ["role:all"] // optional: allow public read
      );
    } catch (error) {
      console.error("Appwrite service :: uploadFile :: error", error);
      return false;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(conf.appwriteBucket, fileId);
      return true;
    } catch (error) {
      console.error("Appwrite service :: deleteFile :: error", error);
      return false;
    }
  }

  // For preview URL
  getFilePreview(fileId) {
    try {
      // Use getFileView to generate a URL that can be rendered in <img>
      //return this.bucket.getFileView(conf.appwriteBucket, fileId);
      return this.bucket.getFileView(conf.appwriteBucket, fileId, 400, 300, 80);
    } catch (error) {
      console.error("Appwrite service :: getFilePreview :: error", error);
      return null;
    }
  }
}
 
/**. File Handling
uploadFile(file) → uploads image to storage bucket
deleteFile(fileId) → removes uploaded image
getFilePreview(fileId) → returns the image’s public preview URL */








const service = new Service()

export default service 








/**What is a “Slug”?
A slug is a URL-friendly version of a name or title.
It’s used to create clean, readable URLs for blog posts, pages, or items.

🧠 Example
Suppose you have a blog post titled:
"Learn Redux Toolkit in 10 Minutes"

Then your slug would be something like:
"learn-redux-toolkit-in-10-minutes"

And your blog post URL becomes:
https://yourblog.com/posts/learn-redux-toolkit-in-10-minutes

⚙️ Why use a slug?

✅ User-friendly URLs — easy to read and share.
e.g. /posts/react-hooks looks better than /posts/123456.
🌐 SEO benefits — search engines understand the content from the slug.
🧭 Easy navigation — you can identify posts by slug instead of database ID. */