// src/pages/ProfilePage.js
import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Package } from "lucide-react";
import EmptyState from "../components/customer/EmptyState";
// Import your components
import { useProducts } from "../hooks/useProductsHooks";
import LoadingSpinner from "../components/admin/LoadingSpinner";
import ProductCard from "../components/customer/ProductCard";
import SearchFilter from "../components/customer/SearchFilter";

function ProfilePage() {
  // Product management remains here
  const {
    products,
    loading: productsLoading,
    error: productsError,
  } = useProducts();

  // Get cart/wishlist data and functions from the Layout via context
  const {
    actionLoading,
    error: cartError,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearError,
  } = useOutletContext();

  // Filter and search states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;
    const matchesPrice =
      product.price >= priceRange.min && product.price <= priceRange.max;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handleAddToCart = async (productId) => {
    const result = await addToCart(productId);
    if (result && !result.success) {
      setTimeout(() => clearError(), 3000);
    }
  };

  const handleToggleWishlist = async (productId) => {
    if (isInWishlist(productId)) {
      await removeFromWishlist(productId);
    } else {
      await addToWishlist(productId);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setPriceRange({ min: 0, max: 1000 });
  };

  if (productsLoading) return <LoadingSpinner message="Loading store..." />;

  const error = productsError || cartError;

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <ShoppingBag className="h-10 w-10 text-purple-400" />
            Our Products
          </h1>
          <p className="text-slate-300">
            Discover amazing products at great prices
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert className="mb-6 border-red-500 bg-red-500/10">
            <AlertDescription className="text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Search and Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {" "}
              {/* Adjusted sticky position */}
              <SearchFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                categories={categories}
                onClearFilters={handleClearFilters}
              />
            </div>
          </div>

          {/* Main Content - Products Grid */}
          <div className="lg:col-span-3">
            <p className="text-slate-300 mb-6">
              Showing {filteredProducts.length} of {products.length} products
            </p>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    isInWishlist={isInWishlist(product._id)}
                    loading={actionLoading}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                onClearFilters={handleClearFilters}
                hasFilters={searchTerm || selectedCategory}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
