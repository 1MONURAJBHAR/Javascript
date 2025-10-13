import React from "react";
import '../index.css'
//import { Link } from 'react-router-dom'  
import { NavLink, useNavigate } from "react-router-dom";

/**<Link> is a special component provided by the react-router-dom library.
It is used for navigation between different pages (routes) without reloading the whole web page. */

function Navbar() {

  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <img src="/logo.png" alt="Logo" />
      </div>

      <ul className="nav-links">
        <NavLink to="/">
          <li>Home</li>
        </NavLink>

        <NavLink to="/products">
          <li>Products</li>
        </NavLink>

        <NavLink to="/about">
          <li>About</li>
        </NavLink>

        <NavLink to="/contact">
          <li>Contacts</li>
        </NavLink>

        <NavLink to="/jobs">
          <li>jobs</li>
        </NavLink>
      </ul>

      <button className="nav-btn"  onClick={() => navigate("/about", { replace: true })} >Get Started</button>
    </nav>
  );
}

/**useNavigate is a React Router hook that allows you to navigate (change routes) programmatically —
that is, using JavaScript code, not just clicking a <Link>.
It’s like saying:
“Go to this page when something happens (like after form submit, login, or button click).”


1).our navigation history is saved in history stack, so we can go forward and backward between the functionality 
2).{replace:true} --> it will not save the current path in the history stack instead, it will replace the current path in history stack--> **Only when we use this navigate button**

So, { replace: true } is useful for things like:
Redirects after login (/login → /dashboard)
When you don’t want users to go “back” to a previous route


| Mode                       | Behavior                    | Browser back button               |
| -------------------------- | --------------------------- | --------------------------------- |
| Default (`replace: false`) | Adds a new entry in history | ✅ Goes back to previous page      |
| `{ replace: true }`        | Replaces current entry      | 🚫 Can’t go back to previous page |


**Replace vs Push (important!)**
| Option                                 | Behavior                                                  |
| -------------------------------------- | --------------------------------------------------------- |
| `navigate("/home")`                    | Pushes a new entry to the history stack (you can go back) |
| `navigate("/home", { replace: true })` | Replaces the current entry (you cannot go back)           |



*/ 

export default Navbar;




//Link
/**| Feature                  | `<a>` tag (HTML)                       | `<Link>` (React Router)                  |
   | ------------------------ | -------------------------------------- | ---------------------------------------- |
   | Page Reload              | 🔁 Yes — full page reloads each time   | 🚫 No — page updates dynamically         |
   | Speed                    | ⏳ Slower (reloads HTML, CSS, JS again) | ⚡ Faster (changes only part of the page) |
   | React Router Integration | ❌ Not connected                        | ✅ Works with Router to change route      |
   | Example                  | `<a href="/about">About</a>`           | `<Link to="/about">About</Link>`         |
 
 purpose of <Link> in React:
Navigate between routes without page reloads
Improve performance and user experience
Keep app state (no reset like with <a>)
Work with React Router for SPA (Single Page App) behavior
 
 
   */

/**React’s CSS Import Rule

React (via Vite or Create React App) doesn’t automatically include every CSS file in your src folder.
You must explicitly import each CSS file you want to use in your component or entry file (main.jsx or App.jsx).

✅ Example (Recommended way)

If your file structure is:

src/
 ├── components/
 │     ├── Navbar.jsx
 │     └── Navbar.css
 ├── App.jsx
 └── main.jsx


Then inside Navbar.jsx:

import './Navbar.css';


This ensures the styles are bundled only when the Navbar component is used — cleaner and modular.

⚙️ Alternative (Global Style)

If you want one CSS file for the whole app (like index.css or App.css),
you can import it once at the top level — usually inside main.jsx or App.jsx:

import './App.css';


Then styles inside that file will be applied globally to all components (including Navbar).


| Case                                        | Need `import`? | Where                           |
| ------------------------------------------- | -------------- | ------------------------------- |
| Component-specific CSS (e.g., `Navbar.css`) | ✅ Yes          | Inside that component           |
| Global CSS (e.g., `App.css`)                | ✅ Yes          | Once in `App.jsx` or `main.jsx` |
| External CSS (like Bootstrap CDN)           | ❌ No           | Use `<link>` in `index.html`    |
*/