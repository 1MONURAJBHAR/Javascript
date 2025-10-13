import React from "react";
import Contact from "../pages/contact";
import { Outlet } from "react-router-dom";



function ContactLayout() {
  return (
    <div>
      <Contact /> {/* ✅ Renders Contact page */}
      <Outlet /> {/* ✅ Renders nested routes (Info, Form, etc.) */}
    </div>
  );
}

export default ContactLayout;
