import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Truck,
  Edit,
  Search,
  BarChart3,
  Users,
  CheckCircle,
  Clock,
  MapPin,
  TrendingUp,
  AlertCircle
} from "lucide-react";

const AdminRidersPage = () => {
  const riders = [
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
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "success";
      case "busy": return "default";
      case "offline": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Delivery Riders</h2>
        <Button className="bg-gradient-primary hover:opacity-90">
          Add New Rider
        </Button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Riders</p>
                <p className="text-2xl font-bold text-foreground">{riders.length}</p>
                <p className="text-xs text-success">+2 this week</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Now</p>
                <p className="text-2xl font-bold text-success">{riders.filter(r => r.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">Online riders</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Busy</p>
                <p className="text-2xl font-bold text-warning">{riders.filter(r => r.status === "busy").length}</p>
                <p className="text-xs text-muted-foreground">On delivery</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold text-foreground">4.7</p>
                <p className="text-xs text-success">⭐⭐⭐⭐⭐</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all-riders" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all-riders" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            All Riders
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="locations" className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Locations
          </TabsTrigger>
          <TabsTrigger value="issues" className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Issues
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all-riders" className="space-y-6 mt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search riders by name, phone, or location..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="busy">Busy</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-vehicles">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-vehicles">All Vehicles</SelectItem>
                <SelectItem value="motorcycle">Motorcycle</SelectItem>
                <SelectItem value="van">Van</SelectItem>
                <SelectItem value="car">Car</SelectItem>
              </SelectContent>
            </Select>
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
        </TabsContent>

        <TabsContent value="performance" className="space-y-6 mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
                <CardDescription>Riders with highest ratings and delivery counts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {riders.sort((a, b) => b.rating - a.rating).map((rider, index) => (
                    <div key={rider.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-primary">#{index + 1}</span>
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                            {rider.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{rider.name}</p>
                          <p className="text-sm text-muted-foreground">{rider.deliveries} deliveries</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">{rider.rating}</p>
                        <p className="text-xs text-muted-foreground">Rating</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Overall rider performance statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Deliveries per Rider</span>
                  <span className="font-medium text-foreground">{Math.round(riders.reduce((acc, r) => acc + r.deliveries, 0) / riders.length)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Rating</span>
                  <span className="font-medium text-foreground">{(riders.reduce((acc, r) => acc + r.rating, 0) / riders.length).toFixed(1)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Rate</span>
                  <span className="font-medium text-success">{Math.round((riders.filter(r => r.status === "active").length / riders.length) * 100)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Deliveries</span>
                  <span className="font-medium text-foreground">{riders.reduce((acc, r) => acc + r.deliveries, 0)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="locations" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Rider Locations</CardTitle>
              <CardDescription>Distribution of riders across different areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from(new Set(riders.map(r => r.location))).map((location) => {
                  const locationRiders = riders.filter(r => r.location === location);
                  return (
                    <div key={location} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <div>
                          <h4 className="font-medium text-foreground">{location}</h4>
                          <p className="text-sm text-muted-foreground">{locationRiders.length} riders in this area</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <p className="text-sm font-medium text-success">{locationRiders.filter(r => r.status === "active").length}</p>
                          <p className="text-xs text-muted-foreground">Active</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-warning">{locationRiders.filter(r => r.status === "busy").length}</p>
                          <p className="text-xs text-muted-foreground">Busy</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-secondary">{locationRiders.filter(r => r.status === "offline").length}</p>
                          <p className="text-xs text-muted-foreground">Offline</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="issues" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Rider Issues & Reports</CardTitle>
              <CardDescription>Track and manage rider-related issues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: "I001", rider: "Peter Express", issue: "Late delivery complaint", status: "pending", time: "2 hours ago", severity: "medium" },
                  { id: "I002", rider: "Grace Delivery", issue: "Customer reported damaged package", status: "investigating", time: "1 day ago", severity: "high" },
                  { id: "I003", rider: "David Rider", issue: "GPS tracking malfunction", status: "resolved", time: "3 days ago", severity: "low" },
                ].map((issue) => (
                  <div key={issue.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <AlertCircle className={`h-5 w-5 ${
                        issue.severity === "high" ? "text-destructive" :
                        issue.severity === "medium" ? "text-warning" :
                        "text-muted-foreground"
                      }`} />
                      <div>
                        <h4 className="font-medium text-foreground">{issue.rider}</h4>
                        <p className="text-sm text-muted-foreground">{issue.issue}</p>
                        <p className="text-xs text-muted-foreground">Issue ID: {issue.id} • {issue.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={
                        issue.status === "resolved" ? "success" :
                        issue.status === "investigating" ? "warning" :
                        "secondary"
                      }>
                        {issue.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminRidersPage;