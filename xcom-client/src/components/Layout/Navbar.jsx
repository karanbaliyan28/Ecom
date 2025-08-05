// src/components/layout/Navbar.js
import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ShoppingBag, User, LogOut, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { VisuallyHidden } from "@/components/ui/visually-hidden";

// Assuming you have these components from your ProfilePage
import CartSidebar from "../customer/CartSidebar";
import WishlistSidebar from "../customer/WishlistSidebar";
import useStore from "../../store/useStore";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Get data from Zustand store
  const {
    cart,
    wishlist,
    user,
    getCartItemCount,
    getCartTotal,
    updateCartQuantity,
    removeFromCart,
    checkout,
    addToCart,
    removeFromWishlist,
    actionLoading,
    logout,
    setUser,
  } = useStore();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("currentUser"));
    if (userData && !user) {
      setUser(userData);
    }
    const handleStorageChange = () => {
      const userData = JSON.parse(localStorage.getItem("currentUser"));
      setUser(userData);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [user, setUser]);

  const handleLogout = () => {
    try {
      localStorage.removeItem("currentUser");
      localStorage.removeItem("token");
      logout(); // Clear store
      toast.success('Logged out successfully');
      navigate("/login");
    } catch (err) {
      console.error('Error during logout:', err);
      toast.error('Error during logout');
    }
  };

  const getNavLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors hover:text-white ${
      isActive ? "text-white" : "text-slate-400"
    } after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:bg-purple-500 after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Trigger (Hamburger Icon) */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-slate-300 hover:text-white hover:bg-slate-800"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
              <SheetContent
                side="left"
                className="bg-slate-900 border-slate-800 text-white"
                aria-describedby={undefined}
              >
                <VisuallyHidden>
                  <SheetTitle>Navigation Menu</SheetTitle>
                </VisuallyHidden>
                <div className="flex flex-col h-full">
                  <div className="flex items-center border-b border-slate-800 pb-4">
                    <NavLink
                      to="/"
                      className="flex items-center gap-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <ShoppingBag className="h-7 w-7 text-purple-500" />
                      <span className="text-xl font-bold">XCom</span>
                    </NavLink>
                  </div>
                  <div className="flex flex-col space-y-4 mt-6">
                    {user?.role === "admin" && (
                      <NavLink
                        to="/admin"
                        className={getNavLinkClass}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Dashboard
                      </NavLink>
                    )}
                    {user?.role === "user" && (
                      <NavLink
                        to="/profile"
                        className={getNavLinkClass}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Products
                      </NavLink>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo and Brand (Desktop) */}
          <div className="flex items-center">
            <NavLink
              to={user?.role === "admin" ? "/admin" : "/profile"}
              className="flex-shrink-0 flex items-center gap-2"
            >
              <ShoppingBag className="h-7 w-7 text-purple-500" />
              <span className="text-xl font-bold text-white hidden sm:inline">
                XCom
              </span>
            </NavLink>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {user?.role === "admin" && (
              <NavLink to="/admin" className={getNavLinkClass}>
                Dashboard
              </NavLink>
            )}
            {user?.role === "user" && (
              <NavLink to="/profile" className={getNavLinkClass}>
                Products
              </NavLink>
            )}
          </div>

          {/* Right side icons */}
          <div className="flex items-center gap-2">
            {user?.role === "user" && (
              <>
                <WishlistSidebar
                  wishlist={wishlist}
                  onAddToCart={addToCart}
                  onRemoveFromWishlist={removeFromWishlist}
                  loading={actionLoading}
                />
                <CartSidebar
                  cart={cart}
                  onUpdateQuantity={updateCartQuantity}
                  onRemoveItem={removeFromCart}
                  onCheckout={checkout}
                  getCartTotal={getCartTotal}
                  getCartItemCount={getCartItemCount}
                  loading={actionLoading}
                />
              </>
            )}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 hover:bg-slate-800 px-2"
                  >
                    <User className="h-5 w-5 text-slate-300" />
                    {/* Display username on medium screens and up */}
                    <span className="hidden md:inline text-sm font-medium text-slate-300">
                      {user.username}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-56 bg-slate-800 border-slate-700 text-white"
                  align="end"
                  forceMount
                >
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.username}
                      </p>
                      <p className="text-xs leading-none text-slate-400">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-700" />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-400 focus:bg-slate-700 focus:text-red-400 cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="outline"
                onClick={() => navigate("/login")}
                className="border-purple-500 text-purple-400 hover:bg-purple-500/10 hover:text-purple-300"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
