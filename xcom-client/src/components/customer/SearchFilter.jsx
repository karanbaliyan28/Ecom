// src/components/customer/SearchFilter.js
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, X } from "lucide-react";

const SearchFilter = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  categories = [],
  onClearFilters,
}) => {
  const hasActiveFilters =
    selectedCategory || priceRange.min > 0 || priceRange.max < 1000;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400"
        />
      </div>

      {/* Filters */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </CardTitle>
            {hasActiveFilters && (
              <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              className="text-slate-400 hover:text-white border-slate-500 hover:border-white"
              icon={<X className="h-4 w-4 mr-1" />}
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Category Filter */}
          <div>
            <h4 className="text-slate-200 font-medium mb-2">Category</h4>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={!selectedCategory ? "default" : "secondary"}
                className={`cursor-pointer ${
                  !selectedCategory
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "bg-slate-700 hover:bg-slate-600"
                }`}
                onClick={() => onCategoryChange("")}
              >
                All
              </Badge>
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={
                    selectedCategory === category ? "default" : "secondary"
                  }
                  className={`cursor-pointer ${
                    selectedCategory === category
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "bg-slate-700 hover:bg-slate-600"
                  }`}
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div>
            <h4 className="text-slate-200 font-medium mb-2">Price Range</h4>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min || ""}
                  onChange={(e) =>
                    onPriceRangeChange({
                      ...priceRange,
                      min: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max === 1000 ? "" : priceRange.max}
                  onChange={(e) =>
                    onPriceRangeChange({
                      ...priceRange,
                      max: parseFloat(e.target.value) || 1000,
                    })
                  }
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>
            <div className="text-slate-400 text-sm mt-1">
              ${priceRange.min} - $
              {priceRange.max === 1000 ? "∞" : priceRange.max}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {selectedCategory && (
            <Badge
              variant="outline"
              className="border-purple-600 text-purple-400"
            >
              Category: {selectedCategory}
              <button
                onClick={() => onCategoryChange("")}
                className="ml-2 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(priceRange.min > 0 || priceRange.max < 1000) && (
            <Badge
              variant="outline"
              className="border-purple-600 text-purple-400"
            >
              Price: ${priceRange.min}-$
              {priceRange.max === 1000 ? "∞" : priceRange.max}
              <button
                onClick={() => onPriceRangeChange({ min: 0, max: 1000 })}
                className="ml-2 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
