import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Search, Filter, Clock, CheckCircle, XCircle, Truck } from "lucide-react";

const BusinessOrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const orders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      phone: "+234 8012 345 678",
      address: "123 Main St, City Center",
      type: "gas",
      items: [{ name: "12.5kg Gas Cylinder", quantity: 2, price: 8500 }],
      total: 17000,
      status: "pending",
      time: "10 mins ago",
      date: "2024-01-15"
    },
    {
      id: "ORD-002",
      customer: "Sarah Johnson",
      phone: "+234 8098 765 432",
      address: "456 Oak Ave, Downtown",
      type: "parcel",
      items: [{ name: "Document Pickup & Delivery", quantity: 1, price: 2500 }],
      total: 2500,
      status: "in-progress",
      time: "25 mins ago",
      date: "2024-01-15"
    },
    {
      id: "ORD-003",
      customer: "Mike Wilson",
      phone: "+234 8076 543 210",
      address: "789 Pine Road, Suburb",
      type: "gas",
      items: [{ name: "6kg Gas Cylinder", quantity: 1, price: 4500 }],
      total: 4500,
      status: "completed",
      time: "1 hour ago",
      date: "2024-01-15"
    },
    {
      id: "ORD-004",
      customer: "Emily Davis",
      phone: "+234 8054 321 098",
      address: "321 Cedar Lane, Uptown",
      type: "gas",
      items: [{ name: "3kg Gas Cylinder", quantity: 3, price: 2800 }],
      total: 8400,
      status: "rejected",
      time: "2 hours ago",
      date: "2024-01-15"
    }
  ];

  const handleOrderAction = (orderId: string, action: "accept" | "reject" | "complete") => {
    console.log(`${action} order ${orderId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "warning";
      case "in-progress": return "secondary";
      case "completed": return "default";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "in-progress": return <Truck className="h-4 w-4" />;
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "rejected": return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const ordersByStatus = {
    all: orders,
    pending: orders.filter(o => o.status === "pending"),
    "in-progress": orders.filter(o => o.status === "in-progress"),
    completed: orders.filter(o => o.status === "completed"),
    rejected: orders.filter(o => o.status === "rejected")
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Orders Management</h1>
        <p className="text-muted-foreground">Manage and track all your customer orders</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">{orders.length}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-warning">{ordersByStatus.pending.length}</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-secondary-foreground">{ordersByStatus["in-progress"].length}</p>
              </div>
              <Truck className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-success">{ordersByStatus.completed.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders by customer name or order ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({orders.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({ordersByStatus.pending.length})</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress ({ordersByStatus["in-progress"].length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({ordersByStatus.completed.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({ordersByStatus.rejected.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="shadow-card hover:shadow-elegant transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Badge variant={getStatusColor(order.status)} className="flex items-center gap-1">
                      {getStatusIcon(order.status)}
                      {order.status.replace("-", " ")}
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

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                  {order.status === "pending" && (
                    <>
                      <Button 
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
                    </>
                  )}
                  {order.status === "in-progress" && (
                    <Button 
                      size="sm"
                      onClick={() => handleOrderAction(order.id, "complete")}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Complete
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {["pending", "in-progress", "completed", "rejected"].map((status) => (
          <TabsContent key={status} value={status} className="space-y-4">
            {ordersByStatus[status as keyof typeof ordersByStatus].map((order) => (
              <Card key={order.id} className="shadow-card hover:shadow-elegant transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge variant={getStatusColor(order.status)} className="flex items-center gap-1">
                        {getStatusIcon(order.status)}
                        {order.status.replace("-", " ")}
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

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                    {order.status === "pending" && (
                      <>
                        <Button 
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
                      </>
                    )}
                    {order.status === "in-progress" && (
                      <Button 
                        size="sm"
                        onClick={() => handleOrderAction(order.id, "complete")}
                        className="bg-primary hover:bg-primary/90"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Complete
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default BusinessOrdersPage;