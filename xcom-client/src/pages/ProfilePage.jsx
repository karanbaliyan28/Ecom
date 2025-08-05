// src/pages/ProfilePage.js
import React, { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Package } from "lucide-react";
import { toast } from "sonner";
import EmptyState from "../components/customer/EmptyState";
// Import your components
import useStore from "../store/useStore";
import LoadingSpinner from "../components/admin/LoadingSpinner";
import ProductCard from "../components/customer/ProductCard";
import SearchFilter from "../components/customer/SearchFilter";

function ProfilePage() {
  // Get all data from Zustand store
  const {
    products,
    loading: productsLoading,
    error: productsError,
    actionLoading,
    error: cartError,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearError,
  } = useStore();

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
    try {
      const result = await addToCart(productId);
      if (result && result.success) {
        toast.success('Product added to cart!');
      } else {
        toast.error(result.error || 'Failed to add to cart');
      }
    } catch (err) {
      console.error('Error adding to cart:', err);
      toast.error('An unexpected error occurred');
    }
  };

  const handleToggleWishlist = async (productId) => {
    try {
      let result;
      if (isInWishlist(productId)) {
        result = await removeFromWishlist(productId);
        if (result && result.success) {
          toast.success('Removed from wishlist');
        } else {
          toast.error(result.error || 'Failed to remove from wishlist');
        }
      } else {
        result = await addToWishlist(productId);
        if (result && result.success) {
          toast.success('Added to wishlist!');
        } else {
          toast.error(result.error || 'Failed to add to wishlist');
        }
      }
    } catch (err) {
      console.error('Error toggling wishlist:', err);
      toast.error('An unexpected error occurred');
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
