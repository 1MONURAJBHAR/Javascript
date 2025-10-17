import React from "react";
import { Container, Logo, LogoutBtn } from "../index";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

/**React — to create the functional component.
Container — a reusable layout component to center and constrain content width.
Logo — your app’s logo component.
LogoutBtn — button to handle user logout (visible only when logged in).
Link — from React Router, used for navigation without reloading the page.
useSelector — a Redux hook to access data from the global store.
useNavigate — from React Router, lets you navigate programmatically. */




function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  /**authStatus — gets the current authentication state (true if logged in, false if not) from Redux.
   * navigate — a function used to redirect users to a new route on button click
   */
  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];
  /**This is an array of navigation links.
Each item has:
name: display name
slug: the route path
active: a condition to decide whether this link should appear.

Logic:
When not logged in (authStatus = false) → show Login and Signup.
When logged in (authStatus = true) → show All Posts, Add Post, and LogoutBtn. */

  return (
    <header className="py-3 shadow bg-gray-500">
      <Container>
        {/**The <header> tag defines the top section of the page.
            Tailwind classes:
            py-3 → padding on top/bottom.
            shadow → gives a shadow effect.
            bg-gray-500 → sets a gray background.
            Wrapped inside <Container> to center content (reusable layout). */}

        <nav className="flex">
          <div className="mr-4">
            <Link to="/">
              <Logo width="70px" />
            </Link>
          </div>
          {/**<nav> — main navigation wrapper with Flexbox layout.
               <Link> → clicking logo redirects to homepage ("/").
               mr-4 adds space to the right of the logo. */}

          <ul className="flex ml-auto">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}
            {/**ul — unordered list to hold nav links.
               ml-auto — pushes the nav items to the right side.
               .map() — loops over navItems.
               Renders only items where item.active is true.

               Each link:
               Uses a <button> that calls navigate(item.slug) → redirects the user to that page.
               Has Tailwind styles for padding, hover effect, and rounded shape. */}

            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}

            {/**Shows Logout button only if the user is logged in (authStatus = true).
                LogoutBtn likely calls Appwrite’s deleteSession() or similar. */}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
///Everything is wrapped properly inside <Container> and <header>.
export default Header;
//Exports the component for use in other parts of the app (like App.jsx).


/**| Part            | Purpose                                              |
| --------------- | ---------------------------------------------------- |
| `authStatus`    | Checks if user is logged in (from Redux).            |
| `navItems`      | Defines all possible navigation links.               |
| `.map()`        | Conditionally renders only active links.             |
| `useNavigate()` | Enables smooth programmatic navigation.              |
| `LogoutBtn`     | Visible only for logged-in users.                    |
| `Container`     | Keeps consistent layout spacing.                     |
| `TailwindCSS`   | Provides all styling for spacing, color, and layout. |
 */