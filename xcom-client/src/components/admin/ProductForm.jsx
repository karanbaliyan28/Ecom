// src/components/admin/ProductForm.js
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogFooter } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";

const ProductForm = ({
  initialData, // Removed default {} to make dependency check cleaner
  onSubmit,
  onCancel,
  isEdit = false,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    imgUrl: "",
    availability: "",
  });

  // This useEffect now has a stable dependency array
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        price: initialData.price?.toString() || "",
        category: initialData.category || "",
        imgUrl: initialData.imgUrl || "",
        availability: initialData.availability?.toString() || "",
      });
    }
  }, [
    // Depend on the primitive values inside the object, not the object itself.
    // This prevents the infinite loop.
    initialData?.name,
    initialData?.price,
    initialData?.category,
    initialData?.imgUrl,
    initialData?.availability,
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="space-y-4 py-2">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-slate-400">
          Product Name *
        </Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="e.g., Wireless Headphones"
          disabled={loading}
          className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:ring-purple-500"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="imgUrl" className="text-slate-400">
          Product Image URL *
        </Label>
        <Input
          id="imgUrl"
          name="imgUrl"
          value={formData.imgUrl}
          onChange={handleInputChange}
          placeholder="https://example.com/image.jpg"
          disabled={loading}
          className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:ring-purple-500"
        />
        {formData.imgUrl && (
          <div className="mt-2 p-2 bg-slate-900/50 rounded-lg inline-block">
            <img
              src={formData.imgUrl}
              alt="Product preview"
              className="w-24 h-24 object-cover rounded-md border-2 border-slate-700"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price" className="text-slate-400">
            Price ($) *
          </Label>
          <Input
            id="price"
            name="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={handleInputChange}
            placeholder="0.00"
            disabled={loading}
            className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:ring-purple-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="availability" className="text-slate-400">
            Availability *
          </Label>
          <Input
            id="availability"
            name="availability"
            type="number"
            value={formData.availability}
            onChange={handleInputChange}
            placeholder="0"
            disabled={loading}
            className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:ring-purple-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category" className="text-slate-400">
          Category *
        </Label>
        <Input
          id="category"
          name="category"
          value={formData.category}
          onChange={handleInputChange}
          placeholder="e.g., Electronics"
          disabled={loading}
          className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 focus:ring-purple-500"
        />
      </div>

      <DialogFooter className="pt-4">
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={loading}
          className="text-slate-200 border-slate-600 hover:bg-slate-700 hover:text-white"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 text-white"
        >
          {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {isEdit ? "Update Product" : "Add Product"}
        </Button>
      </DialogFooter>
    </div>
  );
};

export default ProductForm;
