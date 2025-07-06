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
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">User Management</h2>
        <div className="flex gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              <SelectItem value="active">Active Users</SelectItem>
              <SelectItem value="banned">Banned Users</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search users..." className="pl-10 w-64" />
          </div>
        </div>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold text-foreground">2,847</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold text-success">2,654</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Suspended</p>
                <p className="text-2xl font-bold text-warning">147</p>
              </div>
              <AlertCircle className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Banned</p>
                <p className="text-2xl font-bold text-destructive">46</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users List */}
      <div className="grid gap-4">
        {[
          { id: "U001", name: "John Customer", email: "john@email.com", phone: "+234 8012 345 678", status: "active", orders: 45, joined: "2 months ago" },
          { id: "U002", name: "Mary Client", email: "mary@email.com", phone: "+234 8098 765 432", status: "active", orders: 23, joined: "1 month ago" },
          { id: "U003", name: "James User", email: "james@email.com", phone: "+234 8076 543 210", status: "suspended", orders: 12, joined: "3 weeks ago" },
        ].map((user) => (
          <Card key={user.id} className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">{user.name}</h4>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground">{user.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{user.orders}</p>
                    <p className="text-xs text-muted-foreground">Orders</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{user.joined}</p>
                    <p className="text-xs text-muted-foreground">Joined</p>
                  </div>
                  <Badge variant={getStatusColor(user.status)}>
                    {user.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      <AlertCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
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
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Transactions & Payments</h2>
        <div className="flex gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Transactions</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-gradient-primary hover:opacity-90">
            Export Report
          </Button>
        </div>
      </div>

      {/* Transaction Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground">₦12.8M</p>
                <p className="text-xs text-success">+15% this month</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Withdrawals</p>
                <p className="text-2xl font-bold text-warning">₦250K</p>
                <p className="text-xs text-muted-foreground">23 requests</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Commission Earned</p>
                <p className="text-2xl font-bold text-primary">₦1.28M</p>
                <p className="text-xs text-success">10% platform fee</p>
              </div>
              <CreditCard className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Failed Transactions</p>
                <p className="text-2xl font-bold text-destructive">47</p>
                <p className="text-xs text-muted-foreground">2.1% failure rate</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Withdrawal Requests */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pending Withdrawal Requests</CardTitle>
          <CardDescription>Review and approve vendor/rider withdrawal requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: "W001", requester: "Swift Gas Services", type: "Vendor", amount: 45000, date: "2 hours ago", account: "0123456789 - GTBank" },
              { id: "W002", requester: "David Rider", type: "Rider", amount: 15000, date: "5 hours ago", account: "9876543210 - Access Bank" },
              { id: "W003", requester: "Quick Parcel Hub", type: "Vendor", amount: 78000, date: "1 day ago", account: "5555666677 - First Bank" },
            ].map((withdrawal) => (
              <div key={withdrawal.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {withdrawal.requester.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">{withdrawal.requester}</h4>
                    <p className="text-sm text-muted-foreground">{withdrawal.type} • {withdrawal.account}</p>
                    <p className="text-xs text-muted-foreground">{withdrawal.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium text-foreground">₦{withdrawal.amount.toLocaleString()}</p>
                    <Badge variant="warning">Pending</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Monitor all platform transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: "T001", customer: "John Customer", vendor: "Swift Gas Services", amount: 17000, commission: 1700, status: "completed", time: "2 mins ago" },
              { id: "T002", customer: "Mary Client", vendor: "Quick Parcel Hub", amount: 2500, commission: 250, status: "completed", time: "15 mins ago" },
              { id: "T003", customer: "James User", vendor: "Express Gas Co.", amount: 8500, commission: 850, status: "pending", time: "1 hour ago" },
            ].map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={getStatusColor(transaction.status)}>
                      {transaction.status}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{transaction.time}</span>
                  </div>
                  <p className="font-medium text-foreground">{transaction.customer} → {transaction.vendor}</p>
                  <p className="text-sm text-muted-foreground">Transaction ID: {transaction.id}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">₦{transaction.amount.toLocaleString()}</p>
                  <p className="text-sm text-success">Commission: ₦{transaction.commission.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Platform Settings</h2>
      
      {/* Vendor Management */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Vendor Management</CardTitle>
          <CardDescription>Approve/reject vendor registrations and monitor performance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground">Pending Vendor Applications</h4>
              <p className="text-sm text-muted-foreground">3 applications awaiting review</p>
            </div>
            <Button variant="outline">Review Applications</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground">Vendor Performance Monitoring</h4>
              <p className="text-sm text-muted-foreground">Track vendor metrics and ratings</p>
            </div>
            <Button variant="outline">View Performance</Button>
          </div>
        </CardContent>
      </Card>

      {/* Promotions & Offers */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Promotions & Offers</CardTitle>
          <CardDescription>Manage platform-wide discounts and referral programs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground">Platform Discounts</h4>
              <p className="text-sm text-muted-foreground">Create and manage discount campaigns</p>
            </div>
            <Button className="bg-gradient-primary hover:opacity-90">Create Discount</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground">Referral Program</h4>
              <p className="text-sm text-muted-foreground">Configure referral rewards and bonuses</p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          
          {/* Active Promotions */}
          <div className="space-y-3 pt-4 border-t border-border">
            <h5 className="font-medium text-foreground">Active Promotions</h5>
            {[
              { name: "New User Discount", type: "20% off first order", status: "active", expires: "7 days" },
              { name: "Gas Delivery Special", type: "₦500 off gas orders", status: "active", expires: "3 days" },
            ].map((promo, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{promo.name}</p>
                  <p className="text-sm text-muted-foreground">{promo.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success">{promo.status}</Badge>
                  <span className="text-sm text-muted-foreground">Expires in {promo.expires}</span>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Content Management */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Content Management</CardTitle>
          <CardDescription>Edit Terms, FAQs, and Support articles</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Terms & Conditions</h4>
              <p className="text-sm text-muted-foreground mb-3">Last updated: 2 weeks ago</p>
              <Button variant="outline" size="sm" className="w-full">Edit Terms</Button>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Privacy Policy</h4>
              <p className="text-sm text-muted-foreground mb-3">Last updated: 1 month ago</p>
              <Button variant="outline" size="sm" className="w-full">Edit Policy</Button>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium text-foreground mb-2">FAQ Section</h4>
              <p className="text-sm text-muted-foreground mb-3">45 articles published</p>
              <Button variant="outline" size="sm" className="w-full">Manage FAQs</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Push Notifications Manager</CardTitle>
          <CardDescription>Send platform-wide notifications to users, vendors, and riders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground">Send Notification</h4>
              <p className="text-sm text-muted-foreground">Broadcast messages to all users or specific groups</p>
            </div>
            <Button className="bg-gradient-primary hover:opacity-90">Create Notification</Button>
          </div>
          
          {/* Recent Notifications */}
          <div className="space-y-3 pt-4 border-t border-border">
            <h5 className="font-medium text-foreground">Recent Notifications</h5>
            {[
              { title: "System Maintenance", message: "Platform will be down for 30 minutes", sent: "2 hours ago", recipients: "All Users" },
              { title: "New Feature Launch", message: "Introducing real-time order tracking", sent: "1 day ago", recipients: "All Users" },
              { title: "Vendor Alert", message: "Update your payout information", sent: "3 days ago", recipients: "Vendors" },
            ].map((notification, index) => (
              <div key={index} className="p-3 bg-muted/20 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{notification.title}</p>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Sent to {notification.recipients} • {notification.sent}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Configuration */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Platform Configuration</CardTitle>
          <CardDescription>General platform settings and configurations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-foreground mb-3">Commission Settings</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Gas Delivery Commission</span>
                  <span className="font-medium text-foreground">10%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Parcel Delivery Commission</span>
                  <span className="font-medium text-foreground">8%</span>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">Update Rates</Button>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-3">Delivery Settings</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Max Delivery Distance</span>
                  <span className="font-medium text-foreground">25 km</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Delivery Time</span>
                  <span className="font-medium text-foreground">45 mins</span>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">Update Settings</Button>
              </div>
            </div>
          </div>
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
                        className="cursor-pointer"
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