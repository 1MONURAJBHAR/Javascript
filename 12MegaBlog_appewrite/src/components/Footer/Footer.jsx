import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

/**
 * Footer Component
 * -----------------
 * Displays the bottom section of the website including:
 * - Company Logo and copyright
 * - Navigation links for Company, Support, and Legals sections
 */
function Footer() {
  return (
    // ✅ SECTION WRAPPER
    // Defines the overall footer area with padding, background color, and border at the top
    <section className="relative overflow-hidden py-10 bg-gray-400 border border-t-2 border-t-black">
      {/* ✅ MAIN CONTAINER */}
      {/* Centers and limits the width of content using Tailwind utility classes */}
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        {/* ✅ GRID LAYOUT FOR FOOTER COLUMNS */}
        {/* Uses flexbox to arrange multiple columns (Logo + Company + Support + Legals) */}
        <div className="-m-6 flex flex-wrap">
          {/* ===================================== */}
          {/*  1. LOGO + COPYRIGHT COLUMN */}
          {/* ===================================== */}
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              {/* Website Logo */}
              <div className="mb-4 inline-flex items-center">
                <Logo width="100px" />
              </div>

              {/* Copyright Text */}
              <div>
                <p className="text-sm text-gray-600">
                  &copy; Copyright 2023. All Rights Reserved by DevUI.
                </p>
              </div>
            </div>
          </div>

          {/* ===================================== */}
          {/* 🧭 2. COMPANY LINKS COLUMN */}
          {/* ===================================== */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
                Company
              </h3>

              {/* Navigation Links */}
              <ul>

                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Features
                  </Link>
                </li>

                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Pricing
                  </Link>                 
                </li>

                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Affiliate Program
                  </Link>
                </li>

                <li>
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Press Kit
                  </Link>
                </li>
                
              </ul>
            </div>
          </div>

          {/* ===================================== */}
          {/* 💬 3. SUPPORT LINKS COLUMN */}
          {/* ===================================== */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
                Support
              </h3>
              <ul>
                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Account
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Help
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Customer Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* ===================================== */}
          {/* ⚖️ 4. LEGALS LINKS COLUMN */}
          {/* ===================================== */}
          <div className="w-full p-6 md:w-1/2 lg:w-3/12">
            <div className="h-full">
              <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
                Legals
              </h3>
              <ul>
                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-base font-medium text-gray-900 hover:text-gray-700"
                    to="/"
                  >
                    Licensing
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;
        