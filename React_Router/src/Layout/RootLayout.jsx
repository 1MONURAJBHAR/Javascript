import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from "../components/Navbar";

//In rootLoyout we mount that components that will not changed frequently, like Navbar, Header, Footer & etc..
//whenever we will open any webpage, the root layout will be loaded & in rootLayout we will mount the navigation bar, so it will be displayed in all pages
const RootLayout = () => {
  return (
    <div>
      <Navbar /> {/**This Navbar will be displayed in all pages */}
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
}

export default RootLayout
