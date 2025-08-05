// src/components/admin/StatsCards.js
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, DollarSign, Tag } from "lucide-react";

const StatsCards = ({ products }) => {
  const totalProducts = products.length;
  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.availability,
    0
  );
  const lowStockItems = products.filter((p) => p.availability < 10).length;

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
      iconColor: "text-purple-400",
    },
    {
      title: "Total Value",
      value: `$${totalValue.toLocaleString()}`,
      icon: DollarSign,
      iconColor: "text-green-400",
    },
    {
      title: "Low Stock Items",
      value: lowStockItems,
      icon: Tag,
      iconColor: "text-orange-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-slate-800/50 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-200">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
