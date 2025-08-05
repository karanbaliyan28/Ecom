// src/components/customer/CartSidebar.js
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShoppingCart, Package, ArrowRight } from "lucide-react";
import CartItem from "./CartItem";
import CheckoutForm from "./CheckoutForm";

const CartSidebar = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  getCartTotal,
  getCartItemCount,
  loading = false,
}) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const itemCount = getCartItemCount();
  const total = getCartTotal();

  const handleCheckout = async (shippingInfo) => {
    const result = await onCheckout(shippingInfo);
    if (result && result.success) {
      setIsCheckoutOpen(false);
    }
    return result;
  };

  return (
    <>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="relative border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-slate-500"
          >
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs bg-purple-600 hover:bg-purple-700 text-white p-0 border-0">
                {itemCount}
              </Badge>
            )}
          </Button>
        </SheetTrigger>

        <SheetContent className="w-full sm:w-96 bg-slate-900 border-slate-700 text-white flex flex-col p-0">
          <SheetHeader className="p-6 border-b border-slate-700 bg-slate-900">
            <SheetTitle className="flex items-center gap-2 text-white text-lg">
              <ShoppingCart className="h-5 w-5 text-purple-400" />
              Shopping Cart
            </SheetTitle>
            <SheetDescription className="text-slate-300">
              You have {itemCount} {itemCount === 1 ? "item" : "items"} in your
              cart.
            </SheetDescription>
          </SheetHeader>

          {/* This ensures the layout works correctly */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                <Package className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-300">
                  Your cart is empty
                </h3>
                <p className="text-slate-400 mt-1">
                  Add items to see them here.
                </p>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <ScrollArea className="flex-1 px-6 py-4">
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <CartItem
                        key={item.productId?._id || item._id}
                        item={item}
                        onUpdateQuantity={onUpdateQuantity}
                        onRemove={onRemoveItem}
                        loading={loading}
                      />
                    ))}
                  </div>
                </ScrollArea>

                {/* Cart Summary & Checkout */}
                <div className="border-t border-slate-800 p-6 bg-slate-900/50">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardContent className="p-4 space-y-3">
                      <div className="flex justify-between text-slate-300 text-sm">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-300 text-sm">
                        <span>Shipping</span>
                        <span className="text-green-400">Free</span>
                      </div>
                      <div className="border-t border-slate-700 pt-3 mt-3">
                        <div className="flex justify-between text-white font-bold text-lg">
                          <span>Total</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Button
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white text-md h-12"
                    disabled={loading}
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Checkout Form Modal */}
      <CheckoutForm
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmit={handleCheckout}
        total={total}
        loading={loading}
      />
    </>
  );
};

export default CartSidebar;
