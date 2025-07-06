import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart, TrendingUp, DollarSign, Clock, CheckCircle } from "lucide-react";

const BusinessDashboardPage = () => {
  const stats = [
    {
      title: "Today's Orders",
      value: "12",
      icon: ShoppingCart,
      change: "+8%",
      changeType: "positive" as const
    },
    {
      title: "Total Revenue",
      value: "₦145,000",
      icon: DollarSign,
      change: "+12%",
      changeType: "positive" as const
    },
    {
      title: "Active Orders",
      value: "3",
      icon: Clock,
      change: "-2",
      changeType: "neutral" as const
    },
    {
      title: "Completed Orders",
      value: "48",
      icon: CheckCircle,
      change: "+15%",
      changeType: "positive" as const
    }
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      type: "Gas Delivery",
      amount: 17000,
      status: "pending"
    },
    {
      id: "ORD-002",
      customer: "Sarah Johnson",
      type: "Parcel Delivery",
      amount: 2500,
      status: "completed"
    },
    {
      id: "ORD-003",
      customer: "Mike Wilson",
      type: "Gas Delivery",
      amount: 8500,
      status: "in-progress"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "warning";
      case "completed": return "default";
      case "in-progress": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Business Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your business today.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className={`text-sm ${stat.changeType === 'positive' ? 'text-success' : stat.changeType === 'neutral' ? 'text-muted-foreground' : 'text-destructive'}`}>
                    {stat.change} from yesterday
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Recent Orders
            </CardTitle>
            <CardDescription>Your latest customer orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{order.customer}</p>
                    <p className="text-sm text-muted-foreground">{order.type}</p>
                    <p className="text-xs text-muted-foreground">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">₦{order.amount.toLocaleString()}</p>
                    <Badge variant={getStatusColor(order.status)} className="text-xs">
                      {order.status.replace("-", " ")}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Inventory Status */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Inventory Status
            </CardTitle>
            <CardDescription>Current stock levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">12.5kg Gas Cylinder</p>
                  <p className="text-sm text-muted-foreground">₦8,500 each</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">45 units</p>
                  <Badge variant="default" className="text-xs">In Stock</Badge>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">6kg Gas Cylinder</p>
                  <p className="text-sm text-muted-foreground">₦4,500 each</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">8 units</p>
                  <Badge variant="warning" className="text-xs">Low Stock</Badge>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-foreground">3kg Gas Cylinder</p>
                  <p className="text-sm text-muted-foreground">₦2,800 each</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">0 units</p>
                  <Badge variant="destructive" className="text-xs">Out of Stock</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Performance Overview
          </CardTitle>
          <CardDescription>Your business performance this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">₦847,500</p>
              <p className="text-muted-foreground">Weekly Revenue</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-success">4.8⭐</p>
              <p className="text-muted-foreground">Customer Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">89%</p>
              <p className="text-muted-foreground">Order Completion Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BusinessDashboardPage;