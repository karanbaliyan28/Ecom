// src/pages/AdminPage.js
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Package, Search } from "lucide-react";

// Import our custom components
import useStore from "../store/useStore";
import { toast } from "sonner";
import LoadingSpinner from "../components/admin/LoadingSpinner";
import StatsCards from "../components/admin/StatsCards";
import ProductCard from "../components/admin/ProductCard";
import ProductForm from "../components/admin/ProductForm";

function AdminPage() {
  const {
    products,
    loading,
    actionLoading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    clearError,
  } = useStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter products based on search term
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle add product
  const handleAddProduct = async (formData) => {
    try {
      const result = await addProduct(formData);
      if (result.success) {
        toast.success('Product added successfully!');
        setIsAddDialogOpen(false);
      } else {
        toast.error(result.error || 'Failed to add product');
      }
    } catch (err) {
      console.error('Error adding product:', err);
      toast.error('An unexpected error occurred');
    }
  };

  // Handle edit product
  const handleEditProduct = async (formData) => {
    try {
      const result = await updateProduct(selectedProduct._id, formData);
      if (result.success) {
        toast.success('Product updated successfully!');
        setIsEditDialogOpen(false);
        setSelectedProduct(null);
      } else {
        toast.error(result.error || 'Failed to update product');
      }
    } catch (err) {
      console.error('Error updating product:', err);
      toast.error('An unexpected error occurred');
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const result = await deleteProduct(productId);
        if (result.success) {
          toast.success('Product deleted successfully!');
        } else {
          toast.error(result.error || 'Failed to delete product');
        }
      } catch (err) {
        console.error('Error deleting product:', err);
        toast.error('An unexpected error occurred');
      }
    }
  };

  // Open edit dialog
  const openEditDialog = (product) => {
    setSelectedProduct(product);
    setIsEditDialogOpen(true);
  };

  // Handle dialog close
  const handleAddDialogClose = () => {
    setIsAddDialogOpen(false);
    clearError();
  };

  const handleEditDialogClose = () => {
    setIsEditDialogOpen(false);
    setSelectedProduct(null);
    clearError();
  };

  // Show loading spinner during initial load
  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Package className="h-10 w-10 text-purple-400" />
            Admin Dashboard
          </h1>
          <p className="text-slate-300">Manage your products and inventory</p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert className="mb-6 border-red-500 bg-red-500/10">
            <AlertDescription className="text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400"
            />
          </div>

          {/* Add Product Dialog */}
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">
                  Add New Product
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Create a new product for your inventory. All fields marked
                  with * are required.
                </DialogDescription>
              </DialogHeader>
              <ProductForm
                onSubmit={handleAddProduct}
                onCancel={handleAddDialogClose}
                loading={actionLoading}
                isEdit={false}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <StatsCards products={products} />

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={openEditDialog}
              onDelete={handleDeleteProduct}
              loading={actionLoading}
            />
          ))}
        </div>

        {/* Edit Product Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px] bg-slate-800 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">Edit Product</DialogTitle>
              <DialogDescription className="text-slate-400">
                Update the product information. All fields marked with * are
                required.
              </DialogDescription>
            </DialogHeader>
            {selectedProduct && (
              <ProductForm
                initialData={selectedProduct}
                onSubmit={handleEditProduct}
                onCancel={handleEditDialogClose}
                loading={actionLoading}
                isEdit={true}
              />
            )}
          </DialogContent>
        </Dialog>

        {/* Empty State */}
        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-300 mb-2">
              {searchTerm ? "No products found" : "No products yet"}
            </h3>
            <p className="text-slate-400 mb-6">
              {searchTerm
                ? "Try adjusting your search criteria"
                : "Get started by adding your first product"}
            </p>
            {!searchTerm && (
              <Button
                onClick={() => setIsAddDialogOpen(true)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Product
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
