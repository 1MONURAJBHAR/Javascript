import React, { useEffect } from "react";
import appwriteService from "../Appwrite/config";
import { Link, useFetcher } from "react-router-dom";
/**React → for defining the functional component.
appwriteService → a custom service you’ve written that interacts with the Appwrite backend, such as fetching or previewing files (images).
Link → from react-router-dom, used to navigate to another route (a specific post page) without reloading the page. */


function PostCard({ $id, title, featuredimage }) {

//   useEffect(() => {       //just for fun!...
//   console.log(title);
// },[title])
 

  /**This component takes three props:
$id → the unique ID of the post (used for the link).
title → the title of the post.
featuredImage → the file ID (or reference) to the post’s image stored in Appwrite.
These props are likely coming from a list of posts fetched from Appwrite’s database. */
  
  
  return (
    /*Link to={`/post/${$id}`}>
       Wraps the entire card inside a <Link> component.
       Clicking the card navigates to "/post/{id}" (for example /post/12345), showing the full post page.*/

    <Link to={`/post/${$id}`}>
      <div className="w-full bg-gray-100 rounded-xl p-4">
        <div className="w-full justify-center mb-4">

          <img
            src={appwriteService.getFilePreview(featuredimage)}
            alt={title}
            className="rounded-xl"
          />
          {/**appwriteService.getFilePreview(featuredImage) →
              Calls a function that returns the URL of the image stored on Appwrite (used as src).
              The alt attribute ensures accessibility.
              Adds a little margin (mb-4) below the image. */}
        </div>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
//Makes this component reusable — it can be imported anywhere in your app, e.g., on the Home or PostsList page.


/**| Part                               | Purpose                                    |
| ---------------------------------- | ------------------------------------------ |
| `Link`                             | Navigates to the post’s page when clicked  |
| `$id`                              | Unique post identifier (used in the route) |
| `featuredImage`                    | Appwrite file ID for the image             |
| `appwriteService.getFilePreview()` | Converts file ID into image URL            |
| `title`                            | Displays the post title                    |
| Tailwind classes                   | Give the card a modern UI design           |




In short:
This PostCard component shows a preview of a blog post — including its image and title — and links to that post’s detailed page. 
It uses Appwrite for file hosting and React Router for navigation.*/