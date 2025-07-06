import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Star, Clock, Package } from "lucide-react";

const BusinessAnalyticsPage = () => {
  const analyticsData = {
    revenue: {
      current: 847500,
      previous: 756200,
      growth: 12.1
    },
    orders: {
      current: 156,
      previous: 142,
      growth: 9.9
    },
    customers: {
      current: 89,
      previous: 76,
      growth: 17.1
    },
    avgOrderValue: {
      current: 5432,
      previous: 5327,
      growth: 2.0
    }
  };

  const topProducts = [
    { name: "12.5kg Gas Cylinder", sales: 45, revenue: 382500, percentage: 45.2 },
    { name: "6kg Gas Cylinder", sales: 28, revenue: 126000, percentage: 14.9 },
    { name: "3kg Gas Cylinder", sales: 32, revenue: 89600, percentage: 10.6 },
    { name: "Gas Regulator", sales: 15, revenue: 48000, percentage: 5.7 },
    { name: "Parcel Delivery", sales: 36, revenue: 90000, percentage: 10.6 }
  ];

  const customerMetrics = [
    { metric: "Customer Satisfaction", value: "4.8", unit: "⭐", trend: "+0.2" },
    { metric: "Avg Delivery Time", value: "45", unit: "mins", trend: "-5 min" },
    { metric: "Order Completion Rate", value: "94", unit: "%", trend: "+3%" },
    { metric: "Customer Retention", value: "78", unit: "%", trend: "+12%" }
  ];

  const recentActivity = [
    { action: "New order from John Doe", time: "5 minutes ago", amount: "₦17,000" },
    { action: "Inventory restocked - 6kg Cylinders", time: "1 hour ago", amount: "+20 units" },
    { action: "Payment received", time: "2 hours ago", amount: "₦45,500" },
    { action: "Customer review received", time: "3 hours ago", amount: "⭐⭐⭐⭐⭐" },
    { action: "Order completed - Sarah Johnson", time: "4 hours ago", amount: "₦2,500" }
  ];

  const formatGrowth = (growth: number) => {
    const isPositive = growth > 0;
    const icon = isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />;
    const color = isPositive ? "text-success" : "text-destructive";
    
    return (
      <span className={`flex items-center gap-1 text-xs ${color}`}>
        {icon}
        {Math.abs(growth).toFixed(1)}%
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Business Analytics</h1>
        <p className="text-muted-foreground">Track your business performance and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground">₦{analyticsData.revenue.current.toLocaleString()}</p>
                {formatGrowth(analyticsData.revenue.growth)}
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">{analyticsData.orders.current}</p>
                {formatGrowth(analyticsData.orders.growth)}
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Customers</p>
                <p className="text-2xl font-bold text-foreground">{analyticsData.customers.current}</p>
                {formatGrowth(analyticsData.customers.growth)}
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
                <p className="text-2xl font-bold text-foreground">₦{analyticsData.avgOrderValue.current.toLocaleString()}</p>
                {formatGrowth(analyticsData.avgOrderValue.growth)}
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Top Products
            </CardTitle>
            <CardDescription>Best performing products this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="w-6 h-6 p-0 flex items-center justify-center">
                      {index + 1}
                    </Badge>
                    <div>
                      <p className="font-medium text-foreground">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">₦{product.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">{product.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Metrics */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Customer Metrics
            </CardTitle>
            <CardDescription>Customer satisfaction and service metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customerMetrics.map((metric) => (
                <div key={metric.metric} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{metric.metric}</p>
                    <p className="text-sm text-muted-foreground">vs last month</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{metric.value}{metric.unit}</p>
                    <p className="text-sm text-success">{metric.trend}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>Latest business activities and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
                <Badge variant="secondary" className="font-mono">
                  {activity.amount}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Monthly Performance Summary</CardTitle>
          <CardDescription>Overall business performance this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">₦847,500</p>
              <p className="text-muted-foreground">Total Revenue</p>
              <p className="text-sm text-success">+12.1% from last month</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">156</p>
              <p className="text-muted-foreground">Orders Completed</p>
              <p className="text-sm text-success">+9.9% from last month</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-warning">4.8⭐</p>
              <p className="text-muted-foreground">Customer Rating</p>
              <p className="text-sm text-success">+0.2 from last month</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BusinessAnalyticsPage;