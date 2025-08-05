// src/components/layout/Layout.js
import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { useCartWishlist } from "../../hooks/useCartWishlist"; // Adjust path if needed

const Layout = () => {
  // The cart and wishlist logic now lives in the layout
  const cartWishlistData = useCartWishlist();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Pass the data and functions to the Navbar */}
      <Navbar cartWishlistData={cartWishlistData} />
      <main>
        {/* Pass the data and functions to the child pages (ProfilePage, etc.) */}
        <Outlet context={cartWishlistData} />
      </main>
    </div>
  );
};

export default Layout;
