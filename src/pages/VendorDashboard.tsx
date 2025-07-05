import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Package, Truck, Clock, CheckCircle, XCircle, AlertCircle, Plus } from "lucide-react";

const VendorDashboard = () => {
  const [activeOrders, setActiveOrders] = useState([
    {
      id: "ORD-001",
      type: "gas",
      customer: "John Doe",
      address: "123 Main St, City Center",
      phone: "+234 8012 345 678",
      items: [{ name: "12.5kg Gas Cylinder", quantity: 2, price: 8500 }],
      total: 17000,
      status: "pending",
      time: "10 mins ago"
    },
    {
      id: "ORD-002", 
      type: "parcel",
      customer: "Sarah Johnson",
      address: "456 Oak Ave, Downtown",
      phone: "+234 8098 765 432",
      items: [{ name: "Document Pickup & Delivery", quantity: 1, price: 2500 }],
      total: 2500,
      status: "accepted",
      time: "25 mins ago"
    }
  ]);

  const [inventory, setInventory] = useState([
    { id: 1, name: "12.5kg Gas Cylinder", stock: 45, price: 8500, status: "in-stock" },
    { id: 2, name: "6kg Gas Cylinder", stock: 8, price: 4500, status: "low-stock" },
    { id: 3, name: "3kg Gas Cylinder", stock: 0, price: 2800, status: "out-of-stock" }
  ]);

  const handleOrderAction = (orderId: string, action: "accept" | "reject") => {
    setActiveOrders(orders => 
      orders.map(order => 
        order.id === orderId 
          ? { ...order, status: action === "accept" ? "accepted" : "rejected" }
          : order
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "warning";
      case "accepted": return "success"; 
      case "rejected": return "destructive";
      case "completed": return "default";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "accepted": return <CheckCircle className="h-4 w-4" />;
      case "rejected": return <XCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-surface">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Package className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Vendor Dashboard</h1>
                <p className="text-sm text-muted-foreground">Swift Gas & Parcel Services</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  3
                </Badge>
              </Button>
              <Avatar>
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary text-primary-foreground">VS</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Orders</p>
                  <p className="text-2xl font-bold text-foreground">12</p>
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
                  <p className="text-2xl font-bold text-foreground">₦145,000</p>
                </div>
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Orders</p>
                  <p className="text-2xl font-bold text-foreground">{activeOrders.length}</p>
                </div>
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Deliveries</p>
                  <p className="text-2xl font-bold text-foreground">8</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Truck className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="orders">Active Orders</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Incoming Orders</h2>
              <Badge variant="secondary" className="text-sm">
                {activeOrders.filter(o => o.status === "pending").length} pending
              </Badge>
            </div>

            <div className="grid gap-4">
              {activeOrders.map((order) => (
                <Card key={order.id} className="shadow-card hover:shadow-elegant transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Badge variant={getStatusColor(order.status)} className="flex items-center gap-1">
                          {getStatusIcon(order.status)}
                          {order.status}
                        </Badge>
                        <Badge variant="outline">{order.type}</Badge>
                        <span className="text-sm text-muted-foreground">{order.time}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Order ID</p>
                        <p className="font-medium text-foreground">{order.id}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Customer Details</h4>
                        <p className="text-sm text-foreground">{order.customer}</p>
                        <p className="text-sm text-muted-foreground">{order.phone}</p>
                        <p className="text-sm text-muted-foreground">{order.address}</p>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Order Items</h4>
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm mb-1">
                            <span className="text-foreground">{item.name} x{item.quantity}</span>
                            <span className="text-foreground font-medium">₦{item.price.toLocaleString()}</span>
                          </div>
                        ))}
                        <div className="flex justify-between text-sm font-medium pt-2 border-t border-border">
                          <span className="text-foreground">Total</span>
                          <span className="text-foreground">₦{order.total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {order.status === "pending" && (
                      <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                        <Button 
                          variant="default"
                          size="sm"
                          onClick={() => handleOrderAction(order.id, "accept")}
                          className="bg-success hover:bg-success/90 text-success-foreground"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Accept Order
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => handleOrderAction(order.id, "reject")}
                          className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Gas Cylinder Inventory</h2>
              <Button className="bg-gradient-primary hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>

            <div className="grid gap-4">
              {inventory.map((item) => (
                <Card key={item.id} className="shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                          <Package className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">₦{item.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Stock</p>
                          <p className="font-medium text-foreground">{item.stock} units</p>
                        </div>
                        <Badge 
                          variant={item.status === "in-stock" ? "default" : item.status === "low-stock" ? "warning" : "destructive"}
                        >
                          {item.status.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-lg font-semibold text-foreground">Performance Analytics</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Weekly Performance</CardTitle>
                  <CardDescription>Orders completed this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-3xl font-bold text-primary">48</p>
                    <p className="text-muted-foreground">Total Orders</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Customer Satisfaction</CardTitle>
                  <CardDescription>Average rating from customers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-3xl font-bold text-success">4.8</p>
                    <p className="text-muted-foreground">⭐⭐⭐⭐⭐</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VendorDashboard;