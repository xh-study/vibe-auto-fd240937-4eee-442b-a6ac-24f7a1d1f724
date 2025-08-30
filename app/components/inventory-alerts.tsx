"use client";

import { AlertCircle, Package, TrendingDown, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const lowStockItems = [
  { name: "经典白T恤 M码", stock: 3, threshold: 10, sales: 45, lastRestocked: "2周前" },
  { name: "运动鞋 42码", stock: 5, threshold: 15, sales: 32, lastRestocked: "1周前" },
  { name: "牛仔裤 L码", stock: 2, threshold: 8, sales: 28, lastRestocked: "3周前" },
  { name: "双肩包 黑色", stock: 1, threshold: 5, sales: 19, lastRestocked: "1个月前" },
];

const outOfStockItems = [
  { name: "品牌帽子 红色", demand: 23, expectedRestock: "3天后" },
  { name: "运动袜 白色", demand: 15, expectedRestock: "1周后" },
];

export function InventoryAlerts() {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {lowStockItems.map((item) => (
          <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50 border-yellow-200">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-gray-600">
                  库存: {item.stock}件 | 阈值: {item.threshold}件 | 销量: {item.sales}件/周
                </p>
              </div>
            </div>
            <Button size="sm" variant="outline" className="text-xs">
              补货
            </Button>
          </div>
        ))}
      </div>

      {outOfStockItems.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-gray-700">缺货商品</h4>
          {outOfStockItems.map((item) => (
            <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg bg-red-50 border-red-200">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-xs text-gray-600">
                    需求: {item.demand}件 | 预计补货: {item.expectedRestock}
                  </p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="text-xs">
                紧急补货
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="text-center">
        <Button size="sm" variant="ghost" className="text-xs">
          查看全部库存
        </Button>
      </div>
    </div>
  );
}