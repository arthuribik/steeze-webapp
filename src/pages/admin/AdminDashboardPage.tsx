import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Package, 
  TrendingUp, 
  Users, 
  Truck, 
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
  Eye
} from "lucide-react";

const AdminDashboardPage = () => {
  console.log("AdminDashboardPage rendering");
  const vendors = [
    { id: "V001", name: "Swift Gas Services", status: "active" },
    { id: "V002", name: "Quick Parcel Hub", status: "active" },
    { id: "V003", name: "Express Gas Co.", status: "pending" }
  ];

  const riders = [
    { id: "R001", name: "David Rider", status: "active" },
    { id: "R002", name: "Grace Delivery", status: "busy" },
    { id: "R003", name: "Peter Express", status: "offline" }
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      vendor: "Swift Gas Services",
      rider: "David Rider", 
      customer: "John Customer",
      type: "gas",
      amount: 17000,
      status: "delivered",
      time: "2 hours ago"
    },
    {
      id: "ORD-002",
      vendor: "Quick Parcel Hub",
      rider: "Grace Delivery",
      customer: "Mary Client",
      type: "parcel", 
      amount: 2500,
      status: "in-transit",
      time: "1 hour ago"
    },
    {
      id: "ORD-003",
      vendor: "Swift Gas Services",
      rider: "Peter Express",
      customer: "James User",
      type: "gas",
      amount: 8500,
      status: "pending",
      time: "30 mins ago"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "success";
      case "pending": return "warning";
      case "busy": return "default";
      case "offline": return "secondary";
      case "delivered": return "success";
      case "in-transit": return "default";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <CheckCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "delivered": return <CheckCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Platform Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">1,245</p>
                <p className="text-xs text-success">+12% today</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Package className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-2xl font-bold text-foreground">₦8.5M</p>
                <p className="text-xs text-success">+8% this week</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Vendors</p>
                <p className="text-2xl font-bold text-foreground">{vendors.filter(v => v.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">of {vendors.length} total</p>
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
                <p className="text-sm text-muted-foreground">Active Riders</p>
                <p className="text-2xl font-bold text-foreground">{riders.filter(r => r.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">of {riders.length} total</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <Truck className="h-6 w-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold text-foreground">4.7</p>
                <p className="text-xs text-success">⭐⭐⭐⭐⭐</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Platform Orders</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search orders..." className="pl-10 w-64" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="gas">Gas Orders</SelectItem>
                <SelectItem value="parcel">Parcel Orders</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4">
          {recentOrders.map((order) => (
            <Card key={order.id} className="shadow-card hover:shadow-elegant transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Badge variant={getStatusColor(order.status)} className="flex items-center gap-1">
                      {getStatusIcon(order.status)}
                      {order.status}
                    </Badge>
                    <Badge variant="outline">{order.type}</Badge>
                    <span className="text-sm text-muted-foreground">{order.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">₦{order.amount.toLocaleString()}</span>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Order ID</p>
                    <p className="font-medium text-foreground">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Vendor</p>
                    <p className="font-medium text-foreground">{order.vendor}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Rider</p>
                    <p className="font-medium text-foreground">{order.rider}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Customer</p>
                    <p className="font-medium text-foreground">{order.customer}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;