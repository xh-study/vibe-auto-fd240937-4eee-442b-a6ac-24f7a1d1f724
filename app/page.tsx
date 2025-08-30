"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Package, 
  Calendar, 
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Star,
  Target,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react";
import { SalesChart } from "./components/sales-chart";
import { ProductPerformance } from "./components/product-performance";
import { CustomerMetrics } from "./components/customer-metrics";
import { OrderAnalytics } from "./components/order-analytics";
import { InventoryAlerts } from "./components/inventory-alerts";

export default function BrandStoreDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("7d");

  const metrics = [
    {
      title: "总销售额",
      value: "¥128,450",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "订单数量",
      value: "1,234",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "活跃客户",
      value: "856",
      change: "+15.3%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "商品种类",
      value: "342",
      change: "+5.1%",
      trend: "up",
      icon: Package,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  const recentOrders = [
    {
      id: "#ORD-001",
      customer: "张小明",
      amount: "¥299.00",
      status: "completed",
      time: "2分钟前",
      items: 3
    },
    {
      id: "#ORD-002",
      customer: "李美丽",
      amount: "¥599.00",
      status: "processing",
      time: "5分钟前",
      items: 2
    },
    {
      id: "#ORD-003",
      customer: "王大力",
      amount: "¥149.00",
      status: "pending",
      time: "10分钟前",
      items: 1
    },
    {
      id: "#ORD-004",
      customer: "赵小红",
      amount: "¥899.00",
      status: "completed",
      time: "15分钟前",
      items: 5
    }
  ];

  const topProducts = [
    { name: "品牌T恤", sales: 234, revenue: "¥23,400", growth: "+18%" },
    { name: "运动鞋", sales: 189, revenue: "¥56,700", growth: "+12%" },
    { name: "牛仔裤", sales: 156, revenue: "¥31,200", growth: "+8%" },
    { name: "背包", sales: 98, revenue: "¥19,600", growth: "+25%" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">品牌店铺运营看板</h1>
          <p className="text-gray-600">实时监控店铺运营数据，优化经营策略</p>
        </div>

        {/* Period Selector */}
        <div className="mb-6 flex gap-2">
          {["24h", "7d", "30d", "90d"].map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod(period)}
            >
              {period === "24h" ? "今日" : period === "7d" ? "本周" : period === "30d" ? "本月" : "本季度"}
            </Button>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                      <div className="flex items-center mt-2">
                        {metric.trend === "up" ? (
                          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                          {metric.change}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">vs 上期</span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-full ${metric.bgColor}`}>
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="overview">总览</TabsTrigger>
            <TabsTrigger value="sales">销售</TabsTrigger>
            <TabsTrigger value="products">商品</TabsTrigger>
            <TabsTrigger value="customers">客户</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>销售趋势</CardTitle>
                    <CardDescription>过去7天的销售额变化</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SalesChart />
                  </CardContent>
                </Card>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>库存预警</CardTitle>
                    <CardDescription>需要关注的商品</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <InventoryAlerts />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>快速操作</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <Package className="w-4 h-4 mr-2" />
                      添加新商品
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Target className="w-4 h-4 mr-2" />
                      设置促销活动
                    </Button>
                    <Button className="w-full" variant="outline">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      生成报告
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>最近订单</CardTitle>
                  <CardDescription>最新完成的订单</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{order.id}</p>
                          <p className="text-sm text-gray-600">{order.customer} • {order.items}件商品</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{order.amount}</p>
                          <Badge 
                            variant={order.status === "completed" ? "default" : order.status === "processing" ? "secondary" : "outline"}
                            className="text-xs"
                          >
                            {order.status === "completed" ? "已完成" : order.status === "processing" ? "处理中" : "待处理"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>热销商品</CardTitle>
                  <CardDescription>按销量排序的top商品</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.map((product, index) => (
                      <div key={product.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{product.name}</p>
                            <p className="text-xs text-gray-600">{product.sales} 件已售</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-sm">{product.revenue}</p>
                          <p className="text-xs text-green-600">{product.growth}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales">
            <OrderAnalytics />
          </TabsContent>

          <TabsContent value="products">
            <ProductPerformance />
          </TabsContent>

          <TabsContent value="customers">
            <CustomerMetrics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}