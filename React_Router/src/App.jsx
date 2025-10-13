import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider, Router } from 'react-router-dom'
import About from './pages/About'
import RootLayout from './Layout/RootLayout'
import ContactLayout from './Layout/ContactLayout'
import ContactInfo from "./components/contactInfo";   //The first letter of importing statement "i.e: 'C'ontactInfo" must be capital otherwise it will not render.
import ContactForm from "./components/contactForm";   //The first letter of importing statement "i.e: 'C'ontactForm" must be capital otherwise it will not render.
import NotFound from './components/NotFound'
import JobsLayout from './Layout/JobsLayout'
import Jobs, { JobsLoader } from './pages/jobs'
import JobDetails, { jobDetailsLoader } from './components/JobDetails'
import Error from './components/Error'

  /*Now react will not render the whole page again & again it will only update the page whose url is coming in request */
const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route path="" element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<ContactLayout />}>
          <Route path="info" element={<ContactInfo />} /> {/**Nested Routes */}
          <Route path="form" element={<ContactForm />} /> {/**Nested Routes */}
        </Route>
        <Route path='jobs' element={<JobsLayout/>}   errorElement={ <Error/> } >  {/**index means bydefault or automatically it will render the element */}
          <Route index element={ <Jobs />} loader={ JobsLoader } />  {/**This is outlet function automatically  called when /jobs endpoint hits  */}
          <Route path=':id' element={<JobDetails />} loader={jobDetailsLoader} />
          
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  );


  return (
    <RouterProvider router={router} />
  );

}
export default App;


/**https://chatgpt.com/share/68eb8758-83c8-800a-92aa-c0f196f05dbb */
















/*
  //Here react does not render whole page again & again, it only render/changes specific functionality depending on request/click events.
  return (
    <div>
      <Navbar />
      <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
      </div>
    </div>
  );*/
  /**Your App component defines the structure and routing of your entire React app.
     It decides which page (component) to show based on the current URL, without refreshing the page. */

  /**| Component         | Purpose                                         |
     | ----------------- | ----------------------------------------------- |
     | `<BrowserRouter>` | Provides routing functionality to the app       |
     | `<Routes>`        | Holds all defined routes                        |
     | `<Route>`         | Maps a URL path to a React component            |
     | `<Navbar>`        | Shown on every page (contains navigation links) |
 */











/**Step-by-Step Explanation
1. const App = () => { ... }
This is a functional component called App.
It returns JSX (the UI layout of your app).

2. <Navbar />
This renders your navigation bar component (usually containing links or menus).
It appears on every page, because it’s outside of <Routes>.
Example of what Navbar might contain:

<nav>
  <Link to="/">Home</Link>
  <Link to="/products">Products</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
</nav>

3. <Routes> ... </Routes>
Comes from react-router-dom.
It’s a special component that holds all your route definitions.
Think of it as a container that tells React Router:
“Depending on the URL, render one of these components.”

4. <Route path="/" element={<Home />} />
| Line                                                | Meaning                                                |
| --------------------------------------------------- | ------------------------------------------------------ |
| `<Route path="/" element={<Home />} />`             | When user visits `/`, show the `<Home />` page         |
| `<Route path="/products" element={<Products />} />` | When user visits `/products`, show `<Products />` page |
| `<Route path="/about" element={<About />} />`       | When user visits `/about`, show `<About />` page       |
| `<Route path="/contact" element={<Contact />} />`   | When user visits `/contact`, show `<Contact />` page   |


5. How It Works Together

When the user clicks a <Link> or types a URL:
| URL in Browser | What React Router Renders |
| -------------- | ------------------------- |
| `/`            | `<Home />`                |
| `/products`    | `<Products />`            |
| `/about`       | `<About />`               |
| `/contact`     | `<Contact />`             |


React Router doesn’t reload the page — it just swaps the components dynamically in the same browser window.
That’s why it’s called client-side routing.

6. Important: Needs a <BrowserRouter>
For this to work, your whole app must be wrapped in a <BrowserRouter> (usually in main.jsx or index.js):

import { BrowserRouter } from "react-router-dom";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);


That <BrowserRouter> provides the routing context that allows <Routes> and <Link> to work properly.

🧠 Summary
| Component         | Purpose                                         |
| ----------------- | ----------------------------------------------- |
| `<BrowserRouter>` | Provides routing functionality to the app       |
| `<Routes>`        | Holds all defined routes                        |
| `<Route>`         | Maps a URL path to a React component            |
| `<Navbar>`        | Shown on every page (contains navigation links) |


✅ In short:
Your App component defines the structure and routing of your entire React app.
It decides which page (component) to show based on the current URL, without refreshing the page. */