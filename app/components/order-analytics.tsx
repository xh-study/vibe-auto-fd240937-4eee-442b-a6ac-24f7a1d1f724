"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const dailyOrders = [
  { day: "周一", orders: 45, revenue: 6750 },
  { day: "周二", orders: 38, revenue: 5700 },
  { day: "周三", orders: 52, revenue: 7800 },
  { day: "周四", orders: 41, revenue: 6150 },
  { day: "周五", orders: 67, revenue: 10050 },
  { day: "周六", orders: 89, revenue: 13350 },
  { day: "周日", orders: 76, revenue: 11400 },
];

const hourlyData = [
  { hour: "00:00", orders: 2 },
  { hour: "02:00", orders: 1 },
  { hour: "04:00", orders: 0 },
  { hour: "06:00", orders: 3 },
  { hour: "08:00", orders: 8 },
  { hour: "10:00", orders: 15 },
  { hour: "12:00", orders: 25 },
  { hour: "14:00", orders: 18 },
  { hour: "16:00", orders: 22 },
  { hour: "18:00", orders: 35 },
  { hour: "20:00", orders: 45 },
  { hour: "22:00", orders: 28 },
];

const orderStatus = [
  { status: "已完成", count: 856, percentage: 68.5, color: "bg-green-500" },
  { status: "处理中", count: 234, percentage: 18.7, color: "bg-blue-500" },
  { status: "待付款", count: 89, percentage: 7.1, color: "bg-yellow-500" },
  { status: "已取消", count: 55, percentage: 4.4, color: "bg-red-500" },
  { status: "退款中", count: 18, percentage: 1.4, color: "bg-purple-500" },
];

const recentDetailedOrders = [
  { id: "ORD-2024-001", customer: "张小明", items: 3, amount: 299, status: "已完成", date: "2024-01-15" },
  { id: "ORD-2024-002", customer: "李美丽", items: 2, amount: 599, status: "处理中", date: "2024-01-15" },
  { id: "ORD-2024-003", customer: "王大力", items: 1, amount: 149, status: "待付款", date: "2024-01-15" },
  { id: "ORD-2024-004", customer: "赵小红", items: 5, amount: 899, status: "已完成", date: "2024-01-14" },
  { id: "ORD-2024-005", customer: "刘志强", items: 4, amount: 678, status: "已取消", date: "2024-01-14" },
];

export function OrderAnalytics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>每日订单量</CardTitle>
            <CardDescription>过去7天的订单数量和销售额</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyOrders}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="day" 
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
                      name === "orders" ? `${value}单` : `¥${value}`,
                      name === "orders" ? "订单数" : "销售额"
                    ]}
                  />
                  <Bar dataKey="orders" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>订单时段分布</CardTitle>
            <CardDescription>24小时内的订单分布情况</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="hour" 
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
                    formatter={(value: any) => [`${value}单`, "订单数"]}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="orders" 
                    stroke="#8b5cf6" 
                    fill="#8b5cf6" 
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>订单状态分布</CardTitle>
            <CardDescription>当前订单的处理状态</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orderStatus.map((status) => (
                <div key={status.status}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{status.status}</span>
                    <span className="text-sm text-gray-600">{status.count}单 ({status.percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`${status.color} h-2 rounded-full`} 
                      style={{ width: `${status.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>最近订单</CardTitle>
            <CardDescription>最新的订单详情</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-sm">订单号</th>
                    <th className="text-left py-3 px-4 font-medium text-sm">客户</th>
                    <th className="text-left py-3 px-4 font-medium text-sm">商品数</th>
                    <th className="text-left py-3 px-4 font-medium text-sm">金额</th>
                    <th className="text-left py-3 px-4 font-medium text-sm">状态</th>
                    <th className="text-left py-3 px-4 font-medium text-sm">日期</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDetailedOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-mono">{order.id}</td>
                      <td className="py-3 px-4 text-sm">{order.customer}</td>
                      <td className="py-3 px-4 text-sm">{order.items}</td>
                      <td className="py-3 px-4 text-sm font-medium">¥{order.amount}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant={
                            order.status === "已完成" ? "default" :
                            order.status === "处理中" ? "secondary" :
                            order.status === "待付款" ? "outline" :
                            "destructive"
                          }
                          className="text-xs"
                        >
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}