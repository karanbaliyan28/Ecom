// src/components/customer/ProductCard.js
import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Package } from "lucide-react";

const ProductCard = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  loading = false,
}) => {
  const isOutOfStock = product.availability === 0;

  return (
    <Card className="bg-slate-800/50 border-slate-700 transition-all hover:bg-slate-800/70 overflow-hidden group">
      {/* Product Image */}
      <div className="relative h-48 bg-slate-700">
        {product.imgUrl ? (
          <img
            src={product.imgUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            product.imgUrl ? "hidden" : "flex"
          }`}
          style={{ display: product.imgUrl ? "none" : "flex" }}
        >
          <Package className="h-16 w-16 text-slate-500" />
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => onToggleWishlist(product._id)}
          disabled={loading}
          className={`absolute top-2 right-2 p-2 rounded-full transition-all ${
            isInWishlist
              ? "bg-red-500 text-white"
              : "bg-slate-800/80 text-slate-300 hover:bg-red-500 hover:text-white"
          }`}
        >
          <Heart className={`h-4 w-4 ${isInWishlist ? "fill-current" : ""}`} />
        </button>

        {/* Stock Badge */}
        <div className="absolute top-2 left-2">
          <Badge variant={isOutOfStock ? "destructive" : "secondary"}>
            {isOutOfStock ? "Out of Stock" : `${product.availability} left`}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-white text-lg line-clamp-2">
          {product.name}
        </CardTitle>
        <div className="flex justify-between items-center">
          <span className="text-slate-400 text-sm">{product.category}</span>
          <span className="text-purple-400 font-bold text-xl">
            ${product.price}
          </span>
        </div>
      </CardHeader>

      <CardFooter className="pt-0">
        <Button
          onClick={() => onAddToCart(product._id)}
          disabled={loading || isOutOfStock}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
