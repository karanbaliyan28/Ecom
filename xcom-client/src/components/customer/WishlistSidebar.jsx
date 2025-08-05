// src/components/customer/WishlistSidebar.js
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Heart, ShoppingCart, Trash2, Package } from 'lucide-react';

const WishlistItem = ({ item, onAddToCart, onRemove, loading }) => {
  const product = item.product || item;

  return (
    <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
      {/* Product Image */}
      <div className="w-12 h-12 bg-slate-700 rounded-lg overflow-hidden flex-shrink-0">
        {product.imgUrl ? (
          <img 
            src={product.imgUrl} 
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className={`w-full h-full flex items-center justify-center ${product.imgUrl ? 'hidden' : 'flex'}`}
          style={{ display: product.imgUrl ? 'none' : 'flex' }}
        >
          <Package className="h-4 w-4 text-slate-500" />
        </div>
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-white text-sm font-medium truncate">{product.name}</h4>
        <p className="text-slate-400 text-xs">{product.category}</p>
        <p className="text-purple-400 text-sm font-semibold">${product.price}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-1">
        <Button
          size="sm"
          onClick={() => onAddToCart(product._id)}
          disabled={loading || product.availability === 0}
          className="h-8 px-2 bg-purple-600 hover:bg-purple-700"
        >
          <ShoppingCart className="h-3 w-3" />
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onRemove(product._id)}
          disabled={loading}
          className="h-8 px-2"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

const WishlistSidebar = ({ 
  wishlist, 
  onAddToCart, 
  onRemoveFromWishlist,
  loading = false 
}) => {
  const wishlistCount = wishlist.length;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="relative border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-slate-500"
        >
          <Heart className="h-5 w-5" />
          {wishlistCount > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-red-600 hover:bg-red-700 text-white border-0 flex items-center justify-center">
              {wishlistCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:w-96 bg-slate-900 border-slate-700 text-white">
        <SheetHeader className="border-b border-slate-700 pb-4 mb-6">
          <SheetTitle className="text-white text-lg flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-400" />
            Wishlist
          </SheetTitle>
          <SheetDescription className="text-slate-300">
            {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} in your wishlist
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6">
          <ScrollArea className="h-[calc(100vh-120px)] -mx-6 px-6">
            {wishlist.length === 0 ? (
              <div className="text-center py-8">
                <Heart className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Your wishlist is empty</p>
                <p className="text-slate-500 text-sm mt-2">
                  Add items you love to save them for later
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {wishlist.map((item) => (
                  <WishlistItem
                    key={item._id || item.productId}
                    item={item}
                    onAddToCart={onAddToCart}
                    onRemove={onRemoveFromWishlist}
                    loading={loading}
                  />
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default WishlistSidebar;