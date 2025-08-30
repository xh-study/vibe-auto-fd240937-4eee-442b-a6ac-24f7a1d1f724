"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, UserPlus, Repeat, Star } from "lucide-react";

const customerGrowthData = [
  { name: "1月", newCustomers: 120, totalCustomers: 1200 },
  { name: "2月", newCustomers: 150, totalCustomers: 1350 },
  { name: "3月", newCustomers: 180, totalCustomers: 1530 },
  { name: "4月", newCustomers: 220, totalCustomers: 1750 },
  { name: "5月", newCustomers: 195, totalCustomers: 1945 },
  { name: "6月", newCustomers: 240, totalCustomers: 2185 },
];

const customerSegments = [
  { segment: "新客户", count: 240, percentage: 11, color: "bg-blue-500" },
  { segment: "活跃客户", count: 1450, percentage: 66, color: "bg-green-500" },
  { segment: "流失风险", count: 350, percentage: 16, color: "bg-yellow-500" },
  { segment: "已流失", count: 145, percentage: 7, color: "bg-red-500" },
];

const topCustomers = [
  { name: "张小明", orders: 12, spent: "¥2,450", lastOrder: "2天前", status: "活跃" },
  { name: "李美丽", orders: 8, spent: "¥1,890", lastOrder: "1周前", status: "活跃" },
  { name: "王大力", orders: 15, spent: "¥3,200", lastOrder: "3天前", status: "VIP" },
  { name: "赵小红", orders: 6, spent: "¥980", lastOrder: "2周前", status: "一般" },
  { name: "刘志强", orders: 9, spent: "¥1,560", lastOrder: "5天前", status: "活跃" },
];

export function CustomerMetrics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总客户数</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">2,185</p>
                <p className="text-sm text-green-600 mt-1">+12.5% vs 上月</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-full">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">本月新增</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">240</p>
                <p className="text-sm text-green-600 mt-1">+18.2% vs 上月</p>
              </div>
              <div className="p-3 bg-green-50 rounded-full">
                <UserPlus className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">复购率</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">68.5%</p>
                <p className="text-sm text-green-600 mt-1">+5.3% vs 上月</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-full">
                <Repeat className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">平均评分</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">4.7</p>
                <p className="text-sm text-green-600 mt-1">+0.2 vs 上月</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-full">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>客户增长趋势</CardTitle>
            <CardDescription>过去6个月的新增客户和总客户数</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={customerGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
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
                      value,
                      name === "newCustomers" ? "新增客户" : "总客户数"
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="newCustomers" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="新增客户"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="totalCustomers" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="总客户数"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>客户分层</CardTitle>
            <CardDescription>按活跃度的客户分布</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customerSegments.map((segment) => (
                <div key={segment.segment}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{segment.segment}</span>
                    <span className="text-sm text-gray-600">{segment.count}人 ({segment.percentage}%)</span>
                  </div>
                  <Progress value={segment.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>高价值客户</CardTitle>
          <CardDescription>按消费金额排序的top客户</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-sm">客户姓名</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">订单数</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">消费金额</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">最后订单</th>
                  <th className="text-left py-3 px-4 font-medium text-sm">状态</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((customer) => (
                  <tr key={customer.name} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium">{customer.name}</td>
                    <td className="py-3 px-4 text-sm">{customer.orders}</td>
                    <td className="py-3 px-4 text-sm font-medium">{customer.spent}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{customer.lastOrder}</td>
                    <td className="py-3 px-4">
                      <Badge 
                        variant={customer.status === "VIP" ? "default" : customer.status === "活跃" ? "secondary" : "outline"}
                        className="text-xs"
                      >
                        {customer.status}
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