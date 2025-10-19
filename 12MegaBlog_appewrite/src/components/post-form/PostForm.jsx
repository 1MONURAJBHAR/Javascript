import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "../index"
import appwriteService from "../../Appwrite/config"
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
  
  
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.$id || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const submit = async (data) => {
    if (post) {
      const file = data.image[0]
        ? await appwriteService.uploadFile(data.image[0])
        : null;

      if (file) {
        appwriteService.deleteFile(post.featuredImage);
      }

      
      

      const dbPost = await appwriteService.updatePost(post.$id, {
        ...data,
        featuredImage: file ? file.$id : undefined,
      });

      if (dbPost) {
        navigate(`/post/${dbPost.$id}`);
      }
    } else {
      const file = await appwriteService.uploadFile(data.image[0]);

      if (file) {
        const fileId = file.$id;
        data.featuredimage = fileId;
        const dbPost = await appwriteService.createPost({
          ...data,
          userId: userData.$id,
        });

        if (dbPost) {
          navigate(`/post/${dbPost.$id}`);
        }
      }
    }
  }; 

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim() // remove extra spaces from start/end
        .toLowerCase() // make all letters small
        .replace(/[^a-zA-Z\d\s]+/g, "-") // replace special symbols with "-"
        .replace(/\s/g, "-"); // replace spaces with "-"

    return "";
  }, []);

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
        />
        <RTE
          label="Content :"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="w-full mb-4">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-green-500" : undefined}
          className="w-full"
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}



/** 
 What This Code Does
This code defines a React component called PostForm —
it’s a form that lets you create or update a blog post.

🧱 What It Includes

It uses:
React Hook Form – to easily handle form inputs and validation
Appwrite – for uploading files and saving posts to a database
Redux – to get the currently logged-in user
React Router – to move to another page after saving

🪄 Step-by-Step Explanation
1️⃣ useForm — Set up the form
const { register, handleSubmit, watch, setValue, control, getValues } = useForm({...})

This line sets up React Hook Form to control inputs like title, slug, content, and status.
It also sets default values — if you are editing a post, it fills the form with existing post data;
if it’s a new post, it keeps them empty.

2️⃣ userData — Get the logged-in user
const userData = useSelector((state) => state.auth.userData);
This takes the current user’s data (like user ID) from Redux.

3️⃣ submit function — Runs when you submit the form
This is the main function. It does two things depending on the situation:

✏️ If editing an existing post:
Check if a new image was uploaded.
If yes, upload it and delete the old one.
Update the post in Appwrite.
Then go to that post’s page.

🆕 If creating a new post:
Upload the new image.
Save the post in Appwrite with the logged-in user’s ID.
Then go to that new post’s page.

4️⃣ slugTransform — Make a clean URL name
const slugTransform = useCallback((value) => {...});


If you type a title like:
"My First Blog Post!"


It automatically changes it to:
my-first-blog-post


This makes it safe to use in URLs.

5️⃣ useEffect — Automatically update slug
This watches the title field.
Whenever you type something in the title, it automatically updates the slug.

6️⃣ The Form UI — What you actually see
The return part is the visual form:
Left side (2/3 width)
Input for Title
Input for Slug
Rich Text Editor (RTE) for content

Right side (1/3 width)
Input to upload an image
If editing → show existing image
Dropdown (Select) for post status (active/inactive)
Submit button

🧠 In short
👉 If you’re creating a post:
It uploads the image → saves the post → takes you to that post page.

👉 If you’re editing a post:
It replaces the old image (if you changed it) → updates the post → takes you to the updated post page.
 * 
 * 
 * 
| Concept           | Meaning                                       |
| ----------------- | --------------------------------------------- |
| `useForm()`       | Handles all form inputs easily                |
| `register()`      | Connects each input to the form               |
| `handleSubmit()`  | Runs your custom `submit` function            |
| `control`         | Used for custom inputs like TinyMCE editor    |
| `slugTransform()` | Makes a clean URL from the title              |
| `useEffect()`     | Auto-updates the slug when you type the title |
| `useSelector()`   | Gets logged-in user from Redux                |
| `navigate()`      | Redirects after saving                        |
*/


/**What this code does

This part automatically creates and updates a "slug" whenever the user types in the title field.

✏️ Example

If a user types a title like:

My First Blog Post!


It automatically turns into a slug like:

my-first-blog-post

💡 Step-by-step Explanation
1️⃣ slugTransform function
const slugTransform = useCallback((value) => {
  if (value && typeof value === "string")
    return value
      .trim()                            // remove extra spaces from start/end
      .toLowerCase()                     // make all letters small
      .replace(/[^a-zA-Z\d\s]+/g, "-")   // replace special symbols with "-"
      .replace(/\s/g, "-");              // replace spaces with "-"

  return "";
}, []);


This function cleans up the title to make it URL-safe.

| Step            | Input            | Output           |
| --------------- | ---------------- | ---------------- |
| Trim spaces     | `"  My Blog!  "` | `"My Blog!"`     |
| Lowercase       | `"My Blog!"`     | `"my blog!"`     |
| Replace symbols | `"my blog!"`     | `"my-blog-"`     |
| Replace spaces  | `"my blog post"` | `"my-blog-post"` |



useCallback(...)
You see it wrapped in useCallback —
this means React will remember this function and not recreate it every render.
It helps with performance when passed to other hooks (like useEffect).

3️⃣ useEffect — Auto update slug when title changes
React.useEffect(() => {
  const subscription = watch((value, { name }) => {
    if (name === "title") {
      setValue("slug", slugTransform(value.title), { shouldValidate: true });
    }
  });

  return () => subscription.unsubscribe();
}, [watch, slugTransform, setValue]);


Let’s break this part down:
🕵️‍♂️ watch(...)
watch is from React Hook Form.
It keeps “watching” your form fields to see when any of them change.

Here, it listens for changes in any field, but inside we check:
if (name === "title") { ... }


So it only runs when title changes.

⚙️ Inside the if block
When the title changes, it does this:
setValue("slug", slugTransform(value.title), { shouldValidate: true });


That means:
Call slugTransform() on the title text
Set the slug field in the form with that value
{ shouldValidate: true } = tell React Hook Form to re-check validation rules for slug

🧹 Cleanup
At the end:
return () => subscription.unsubscribe();
This stops watching when the component unmounts (to prevent memory leaks).



| Function          | Purpose                                                  |
| ----------------- | -------------------------------------------------------- |
| `slugTransform()` | Turns title text into a clean, URL-friendly slug         |
| `useCallback()`   | Keeps the function from being recreated on each render   |
| `useEffect()`     | Watches for title changes and updates slug automatically |
| `setValue()`      | Updates the slug field in the form                       |
*/