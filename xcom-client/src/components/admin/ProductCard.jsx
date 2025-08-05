// src/components/admin/ProductCard.js
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Package } from "lucide-react";

const ProductCard = ({ product, onEdit, onDelete, loading = false }) => {
  return (
    <Card className="bg-slate-800/50 border-slate-700 transition-all hover:bg-slate-800/70 overflow-hidden">
      {/* Product Image */}
      <div className="relative h-48 bg-slate-700">
        {product.imgUrl ? (
          <img
            src={product.imgUrl}
            alt={product.name}
            className="w-full h-full object-cover"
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
        <div className="absolute top-2 right-2">
          <Badge
            variant={product.availability < 10 ? "destructive" : "secondary"}
          >
            {product.availability < 10 ? "Low Stock" : "In Stock"}
          </Badge>
        </div>
      </div>

      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-white text-lg">{product.name}</CardTitle>
        </div>
        <CardDescription className="text-slate-400">
          {product.category}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Price:</span>
            <span className="text-white font-semibold">${product.price}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Available:</span>
            <span className="text-white font-semibold">
              {product.availability} units
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(product)}
          className="flex-1 border-slate-600 text-gray-700 hover:bg-slate-700"
          disabled={loading}
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(product._id)}
          className="flex-1"
          disabled={loading}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
