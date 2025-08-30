"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const categoryData = [
  { name: "服装", value: 45000, color: "#3b82f6" },
  { name: "鞋类", value: 32000, color: "#10b981" },
  { name: "配饰", value: 28000, color: "#f59e0b" },
  { name: "包袋", value: 18000, color: "#8b5cf6" },
  { name: "其他", value: 12000, color: "#ef4444" },
];

const productData = [
  { name: "经典T恤", stock: 145, sales: 89, revenue: 8900, rating: 4.8 },
  { name: "运动鞋A款", stock: 67, sales: 156, revenue: 23400, rating: 4.6 },
  { name: "牛仔裤", stock: 234, sales: 45, revenue: 6750, rating: 4.5 },
  { name: "双肩包", stock: 23, sales: 78, revenue: 11700, rating: 4.7 },
  { name: "帽子", stock: 89, sales: 123, revenue: 6150, rating: 4.4 },
];

export function ProductPerformance() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>商品类别销售占比</CardTitle>
            <CardDescription>按销售额统计的类别分布</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => [`¥${value}`, "销售额"]}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>商品销量排行</CardTitle>
            <CardDescription>按销量排序的top商品</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                    }}
                    formatter={(value: any, name: string) => [
                      name === "sales" ? `${value}件` : `¥${value}`,
                      name === "sales" ? "销量" : "销售额"
                    ]}
                  />
                  <Bar dataKey="sales" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>商品详情</CardTitle>
          <CardDescription>各商品的库存、销量和评价情况</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm">商品名称</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">库存</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">销量</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">销售额</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">评分</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">状态</th>
                </tr>
              </thead>
              <tbody>
                {productData.map((product) => (
                  <tr key={product.name} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm">{product.name}</td>
                    <td className="py-3 px-4">
                      <span className={`text-sm ${product.stock < 50 ? "text-red-600" : "text-gray-900"}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">{product.sales}</td>
                    <td className="py-3 px-4 text-sm">¥{product.revenue}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <span className="text-sm">{product.rating}</span>
                        <div className="text-yellow-400">★</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge 
                        variant={product.stock < 50 ? "destructive" : "default"}
                        className="text-xs"
                      >
                        {product.stock < 50 ? "库存不足" : "正常"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}