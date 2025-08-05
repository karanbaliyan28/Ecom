// src/components/customer/CartItem.js
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Minus, Trash2, Package } from "lucide-react";

const CartItem = ({ item, onUpdateQuantity, onRemove, loading = false }) => {
  // Ensure we can safely access product details, even if not populated yet
  const product = item.productId || {};
  const quantity = item.quantity || 1;
  const price = product.price || 0;
  const total = price * quantity;

  // Handlers for incrementing and decrementing quantity
  const handleDecrement = () => {
    onUpdateQuantity(product._id, quantity - 1);
  };

  const handleIncrement = () => {
    onUpdateQuantity(product._id, quantity + 1);
  };

  const handleRemove = () => {
    onRemove(product._id);
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700 overflow-hidden">
      <CardContent className="p-3">
        <div className="flex items-center gap-4">
          {/* Product Image */}
          <div className="w-16 h-16 bg-slate-700 rounded-md overflow-hidden flex-shrink-0">
            {product.imgUrl ? (
              <img
                src={product.imgUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="h-8 w-8 text-slate-500" />
              </div>
            )}
          </div>

          {/* Product Info & Quantity Controls */}
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium truncate text-sm">
              {product.name || "Product name not available"}
            </h3>
            <p className="text-slate-400 text-xs mb-2">
              ${price.toFixed(2)} each
            </p>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleDecrement}
                disabled={loading || quantity <= 1}
                className="h-7 w-7 p-0 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                <Minus className="h-4 w-4" />
              </Button>

              <span className="text-white font-semibold text-sm w-8 text-center">
                {quantity}
              </span>

              <Button
                variant="outline"
                size="icon"
                onClick={handleIncrement}
                disabled={loading}
                className="h-7 w-7 p-0 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Total Price & Remove Button */}
          <div className="flex flex-col items-end justify-between self-stretch">
            <p className="text-white font-bold text-sm">${total.toFixed(2)}</p>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRemove}
              disabled={loading}
              className="h-7 w-7 p-0 text-red-500 hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CartItem;
