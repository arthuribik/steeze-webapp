import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Settings, Users, Truck } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      {/* Hero Section */}
      <div className="bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              On-Demand Delivery Platform
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Complete solution for cooking gas delivery and parcel services. 
              Connecting vendors, riders, and customers seamlessly.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Gas Delivery
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Parcel Delivery
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Real-time Tracking
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Apps Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Platform Applications
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive platform consists of multiple applications designed for different users in the delivery ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* User App Card */}
          <Card className="shadow-card hover:shadow-elegant transition-shadow text-center">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">User App</CardTitle>
              <CardDescription>
                Mobile app for customers to request gas and parcel deliveries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline" className="mb-4">Mobile Only</Badge>
              <ul className="text-sm text-muted-foreground space-y-2 text-left">
                <li>• Browse gas providers</li>
                <li>• Schedule deliveries</li>
                <li>• Track orders in real-time</li>
                <li>• Secure payments</li>
              </ul>
            </CardContent>
          </Card>

          {/* Vendor App Card */}
          <Card className="shadow-card hover:shadow-elegant transition-shadow text-center border-primary/20">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-xl">Vendor/POS App</CardTitle>
              <CardDescription>
                Web dashboard for gas vendors and POS agents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="success" className="mb-4">Available Now</Badge>
              <ul className="text-sm text-muted-foreground space-y-2 text-left mb-6">
                <li>• Manage orders & inventory</li>
                <li>• Accept/reject requests</li>
                <li>• Track deliveries</li>
                <li>• Analytics dashboard</li>
              </ul>
              <Link to="/vendor">
                <Button className="w-full bg-gradient-primary hover:opacity-90">
                  Access Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Rider App Card */}
          <Card className="shadow-card hover:shadow-elegant transition-shadow text-center">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="text-xl">Rider App</CardTitle>
              <CardDescription>
                Mobile app for delivery personnel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline" className="mb-4">Mobile Only</Badge>
              <ul className="text-sm text-muted-foreground space-y-2 text-left">
                <li>• Receive delivery requests</li>
                <li>• Navigation & GPS</li>
                <li>• Earnings tracking</li>
                <li>• Status updates</li>
              </ul>
            </CardContent>
          </Card>

          {/* Admin App Card */}
          <Card className="shadow-card hover:shadow-elegant transition-shadow text-center border-accent/20">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-accent-foreground" />
              </div>
              <CardTitle className="text-xl">Admin App</CardTitle>
              <CardDescription>
                Platform management console for administrators
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="success" className="mb-4">Available Now</Badge>
              <ul className="text-sm text-muted-foreground space-y-2 text-left mb-6">
                <li>• Monitor all operations</li>
                <li>• Manage vendors & riders</li>
                <li>• Platform analytics</li>
                <li>• System settings</li>
              </ul>
              <Link to="/admin">
                <Button className="w-full bg-gradient-accent hover:opacity-90">
                  Access Console
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-muted/30">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Platform Features
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive features designed for efficient delivery operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  Real-time Order Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Instant order notifications, acceptance/rejection workflows, and live status tracking for all stakeholders.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-success" />
                  </div>
                  Multi-stakeholder Platform
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Dedicated interfaces for customers, vendors, riders, and administrators with role-specific features.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Truck className="h-5 w-5 text-accent" />
                  </div>
                  Inventory & Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Advanced inventory tracking for gas cylinders, comprehensive analytics, and performance insights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Quick Access Footer */}
      <div className="bg-card border-t border-border shadow-card">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Ready to get started?
              </h3>
              <p className="text-muted-foreground">
                Access the web dashboards for vendor management and platform administration.
              </p>
            </div>
            <div className="flex gap-4">
              <Link to="/vendor">
                <Button variant="outline" size="lg">
                  <Package className="h-5 w-5 mr-2" />
                  Vendor Dashboard
                </Button>
              </Link>
              <Link to="/admin">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90">
                  <Settings className="h-5 w-5 mr-2" />
                  Admin Console
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;