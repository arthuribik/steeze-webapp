import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { 
  Users, 
  Package, 
  Truck, 
  TrendingUp, 
  MapPin, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Settings,
  Search,
  Eye,
  Edit,
  BarChart3,
  CreditCard
} from "lucide-react";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [vendors, setVendors] = useState([
    {
      id: "V001",
      name: "Swift Gas Services",
      owner: "John Vendor",
      phone: "+234 8012 345 678",
      location: "Lagos",
      status: "active",
      orders: 156,
      revenue: 2450000,
      rating: 4.8
    },
    {
      id: "V002", 
      name: "Quick Parcel Hub",
      owner: "Sarah Business",
      phone: "+234 8098 765 432",
      location: "Abuja",
      status: "active",
      orders: 89,
      revenue: 890000,
      rating: 4.5
    },
    {
      id: "V003",
      name: "Express Gas Co.",
      owner: "Mike Seller",
      phone: "+234 8076 543 210", 
      location: "Port Harcourt",
      status: "pending",
      orders: 0,
      revenue: 0,
      rating: 0
    }
  ]);

  const [riders, setRiders] = useState([
    {
      id: "R001",
      name: "David Rider",
      phone: "+234 8011 111 111",
      vehicle: "Motorcycle",
      location: "Lagos Island",
      status: "active",
      deliveries: 234,
      rating: 4.9
    },
    {
      id: "R002",
      name: "Grace Delivery",
      phone: "+234 8022 222 222", 
      vehicle: "Van",
      location: "Ikeja",
      status: "busy",
      deliveries: 189,
      rating: 4.7
    },
    {
      id: "R003",
      name: "Peter Express",
      phone: "+234 8033 333 333",
      vehicle: "Motorcycle", 
      location: "Victoria Island",
      status: "offline",
      deliveries: 145,
      rating: 4.6
    }
  ]);

  const [recentOrders] = useState([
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
  ]);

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

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard / Analytics", icon: BarChart3 },
    { id: "users", label: "User mgt", icon: Users },
    { id: "riders", label: "Riders", icon: Truck },
    { id: "transactions", label: "Transactions", icon: CreditCard },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();
      case "users":
        return renderUserManagement();
      case "riders":
        return renderRiders();
      case "transactions":
        return renderTransactions();
      case "settings":
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => (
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

  const renderUserManagement = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">User Management</h2>
      <Card className="shadow-card">
        <CardContent className="p-6">
          <p className="text-muted-foreground">User management features will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderRiders = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Delivery Riders</h2>
        <Button className="bg-gradient-primary hover:opacity-90">
          Add New Rider
        </Button>
      </div>

      <div className="grid gap-4">
        {riders.map((rider) => (
          <Card key={rider.id} className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      {rider.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">{rider.name}</h4>
                    <p className="text-sm text-muted-foreground">{rider.phone}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Truck className="h-3 w-3" />
                      {rider.vehicle} • {rider.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{rider.deliveries}</p>
                    <p className="text-xs text-muted-foreground">Deliveries</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{rider.rating}</p>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                  <Badge variant={getStatusColor(rider.status)}>
                    {rider.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderTransactions = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Transactions</h2>
      <Card className="shadow-card">
        <CardContent className="p-6">
          <p className="text-muted-foreground">Transaction management features will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Settings</h2>
      <Card className="shadow-card">
        <CardContent className="p-6">
          <p className="text-muted-foreground">Settings panel will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen w-full bg-gradient-surface">
        <Sidebar className="border-r border-border">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Settings className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Admin Panel</h2>
                <p className="text-xs text-muted-foreground">Platform Management</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={activeSection === item.id}
                        onClick={() => setActiveSection(item.id)}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>
          {/* Header */}
          <header className="bg-card border-b border-border shadow-card sticky top-0 z-10">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger />
              <div className="flex-1" />
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Avatar>
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary text-primary-foreground">AD</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6">
            {renderContent()}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;