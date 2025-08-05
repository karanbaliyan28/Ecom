// src/components/customer/EmptyState.js
import React from "react";
import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";

const EmptyState = ({ onClearFilters, hasFilters }) => {
  return (
    <div className="text-center py-16 px-6 bg-slate-800/50 rounded-lg">
      <Package className="h-16 w-16 text-slate-600 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-slate-300 mb-2">
        No Products Found
      </h3>
      <p className="text-slate-400 mb-6 max-w-md mx-auto">
        {hasFilters
          ? "We couldn't find any products matching your current filters. Try adjusting your search."
          : "There are no products to display at the moment. Please check back later!"}
      </p>
      {hasFilters && (
        <Button
          onClick={onClearFilters}
          className="bg-purple-600 hover:bg-purple-700 text-white"
        >
          Clear Filters
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
