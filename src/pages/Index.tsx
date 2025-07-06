import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Settings, Users, Truck, ArrowRight, Zap, Clock, Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-surface">
      {/* Navigation Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/lovable-uploads/d30af5df-127e-4ffa-ab39-31b72d0a8e81.png" 
                alt="Steez Logo" 
                className="h-8"
              />
            </div>
            <div className="flex gap-6 items-center">
              <button className="text-foreground hover:text-primary transition-colors">
                Why Steez?
              </button>
              <button className="text-foreground hover:text-primary transition-colors">
                Contacts
              </button>
              <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Vector Graphics */}
        <div className="absolute inset-0 bg-gradient-primary">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" fill="none">
            <defs>
              <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary-glow))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="150" r="80" fill="url(#heroGradient)" />
            <circle cx="1000" cy="200" r="120" fill="url(#heroGradient)" />
            <circle cx="800" cy="600" r="100" fill="url(#heroGradient)" />
            <path d="M0,400 Q300,200 600,400 T1200,400 V800 H0 Z" fill="url(#heroGradient)" />
          </svg>
        </div>
        
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center max-w-5xl mx-auto text-primary-foreground">
            <div className="flex justify-center mb-8">
              <div className="flex items-center gap-4 bg-card/10 backdrop-blur-sm rounded-2xl px-8 py-4 border border-primary-foreground/20">
                <img 
                  src="/lovable-uploads/d30af5df-127e-4ffa-ab39-31b72d0a8e81.png" 
                  alt="Steez Logo" 
                  className="h-12"
                />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Swift Gas & Parcel
              <span className="block text-primary-glow">Delivery Platform</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Connecting customers, vendors, and riders in Nigeria's most efficient 
              on-demand delivery ecosystem for cooking gas and parcel services.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <Badge variant="secondary" className="text-lg px-6 py-3 bg-card/20 backdrop-blur-sm border-primary-foreground/20">
                <Zap className="h-5 w-5 mr-2" />
                Instant Delivery
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-3 bg-card/20 backdrop-blur-sm border-primary-foreground/20">
                <Clock className="h-5 w-5 mr-2" />
                Real-time Tracking
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-3 bg-card/20 backdrop-blur-sm border-primary-foreground/20">
                <Shield className="h-5 w-5 mr-2" />
                Secure Payments
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/business">
                <Button size="lg" className="bg-card text-primary hover:bg-card/90 shadow-elegant">
                  <Package className="h-5 w-5 mr-2" />
                  Join as Business
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link to="/admin">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-card/10">
                  <Settings className="h-5 w-5 mr-2" />
                  Platform Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Stats */}
      <div className="bg-card border-y border-border">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">1000+</div>
              <div className="text-muted-foreground">Active Vendors</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-success">5000+</div>
              <div className="text-muted-foreground">Successful Deliveries</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">500+</div>
              <div className="text-muted-foreground">Active Riders</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-warning">24/7</div>
              <div className="text-muted-foreground">Service Availability</div>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Applications */}
      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Multi-Platform Ecosystem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive applications designed for every stakeholder in the delivery value chain.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* User App */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105 text-center group">
            <CardHeader className="pb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Users className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                  <span className="text-xs text-success-foreground font-bold">📱</span>
                </div>
              </div>
              <CardTitle className="text-xl mb-2">Customer App</CardTitle>
              <CardDescription className="text-base">
                Mobile app for seamless gas and parcel ordering
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline" className="mb-6">Mobile Only</Badge>
              <ul className="text-sm text-muted-foreground space-y-3 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Browse nearby gas providers
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Schedule instant/future deliveries
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Live order tracking & updates
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Multiple secure payment options
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Business App */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105 text-center group border-primary/20 bg-gradient-to-b from-primary/5 to-transparent">
            <CardHeader className="pb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Package className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                  <span className="text-xs text-success-foreground font-bold">✓</span>
                </div>
              </div>
              <CardTitle className="text-xl mb-2">Business Portal</CardTitle>
              <CardDescription className="text-base">
                Web dashboard for gas vendors and POS agents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge className="mb-6 bg-success text-success-foreground">Available Now</Badge>
              <ul className="text-sm text-muted-foreground space-y-3 text-left mb-8">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Inventory & order management
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Accept/reject delivery requests
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Performance analytics dashboard
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  Financial reporting & insights
                </li>
              </ul>
              <Link to="/business">
                <Button className="w-full bg-gradient-primary hover:opacity-90 group-hover:shadow-glow transition-all">
                  Launch Dashboard
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Rider App */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105 text-center group">
            <CardHeader className="pb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Truck className="h-10 w-10 text-accent-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                  <span className="text-xs text-success-foreground font-bold">📱</span>
                </div>
              </div>
              <CardTitle className="text-xl mb-2">Rider App</CardTitle>
              <CardDescription className="text-base">
                Mobile app for efficient delivery management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="outline" className="mb-6">Mobile Only</Badge>
              <ul className="text-sm text-muted-foreground space-y-3 text-left">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Receive optimized delivery requests
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  GPS navigation & route optimization
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Real-time earnings tracking
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Performance metrics & bonuses
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Admin App */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-105 text-center group border-accent/20 bg-gradient-to-b from-accent/5 to-transparent">
            <CardHeader className="pb-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Settings className="h-10 w-10 text-accent-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                  <span className="text-xs text-success-foreground font-bold">✓</span>
                </div>
              </div>
              <CardTitle className="text-xl mb-2">Admin Console</CardTitle>
              <CardDescription className="text-base">
                Comprehensive platform management system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Badge className="mb-6 bg-success text-success-foreground">Available Now</Badge>
              <ul className="text-sm text-muted-foreground space-y-3 text-left mb-8">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Monitor all platform operations
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Manage vendors, riders & users
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  Advanced analytics & reporting
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  System configuration & settings
                </li>
              </ul>
              <Link to="/admin">
                <Button className="w-full bg-gradient-accent hover:opacity-90 group-hover:shadow-glow transition-all">
                  Access Console
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Showcase */}
      <div className="bg-muted/30 relative overflow-hidden">
        {/* Background Vector Graphics */}
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 1200 600" fill="none">
          <defs>
            <linearGradient id="featuresGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
              <stop offset="100%" stopColor="hsl(var(--primary-glow))" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="featuresGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.12" />
              <stop offset="100%" stopColor="hsl(var(--success))" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="featuresGradient3" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--warning))" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          
          {/* Geometric Shapes */}
          <circle cx="150" cy="120" r="60" fill="url(#featuresGradient1)" />
          <circle cx="1050" cy="480" r="90" fill="url(#featuresGradient2)" />
          <circle cx="600" cy="80" r="40" fill="url(#featuresGradient3)" />
          
          {/* Abstract Polygons */}
          <polygon points="300,50 350,100 320,150 270,130" fill="url(#featuresGradient1)" />
          <polygon points="900,350 950,380 930,430 880,400" fill="url(#featuresGradient2)" />
          <polygon points="200,400 250,420 230,470 180,450" fill="url(#featuresGradient3)" />
          
          {/* Curved Paths */}
          <path d="M0,250 Q200,150 400,250 T800,250 Q1000,200 1200,250 V600 H0 Z" fill="url(#featuresGradient1)" />
          <path d="M0,450 Q300,350 600,450 T1200,450 V600 H0 Z" fill="url(#featuresGradient2)" />
          
          {/* Connecting Lines */}
          <path d="M150,180 Q400,200 600,120 T1050,390" stroke="hsl(var(--primary))" strokeWidth="2" strokeOpacity="0.1" fill="none" />
          <path d="M300,100 Q600,50 900,380" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeOpacity="0.08" fill="none" />
        </svg>

        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Why Choose Steez?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built for Nigeria's unique delivery challenges with cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl mb-2">Lightning Fast</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Advanced route optimization and instant matching algorithms ensure 
                  the fastest possible delivery times across Nigeria.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-success to-success/70 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="h-8 w-8 text-success-foreground" />
                </div>
                <CardTitle className="text-xl mb-2">Secure & Reliable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Bank-grade security, verified vendors, background-checked riders, 
                  and comprehensive insurance coverage for peace of mind.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-accent-foreground" />
                </div>
                <CardTitle className="text-xl mb-2">Community Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Supporting local businesses and creating employment opportunities 
                  while delivering exceptional service to Nigerian communities.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-warning to-warning/70 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="h-8 w-8 text-warning-foreground" />
                </div>
                <CardTitle className="text-xl mb-2">24/7 Available</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Round-the-clock service availability with emergency delivery 
                  options for urgent gas and parcel requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Call-to-Action Footer */}
      <div className="bg-gradient-primary text-primary-foreground relative overflow-hidden">
        {/* Background Vector Graphics */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 400" fill="none">
          <circle cx="200" cy="200" r="100" fill="url(#footerGradient)" />
          <circle cx="1000" cy="100" r="80" fill="url(#footerGradient)" />
          <defs>
            <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary-foreground))" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(var(--primary-foreground))" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative container mx-auto px-6 py-16">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="flex items-center gap-4 bg-card/10 backdrop-blur-sm rounded-2xl px-8 py-4 border border-primary-foreground/20">
                <img 
                  src="/lovable-uploads/d5c38d40-f02e-4369-bf9b-924659731e92.png" 
                  alt="Steez Icon" 
                  className="h-12 w-12"
                />
                <img 
                  src="/lovable-uploads/d30af5df-127e-4ffa-ab39-31b72d0a8e81.png" 
                  alt="Steez Logo" 
                  className="h-8"
                />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Delivery Business?
            </h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Join thousands of businesses already using Steez to streamline their operations 
              and delight their customers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/business">
                <Button size="lg" className="bg-card text-primary hover:bg-card/90 shadow-elegant">
                  <Package className="h-5 w-5 mr-2" />
                  Start Your Business Journey
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link to="/admin">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-card/10">
                  <Settings className="h-5 w-5 mr-2" />
                  Platform Administration
                </Button>
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-primary-foreground/20">
              <p className="text-primary-foreground/70">
                © 2024 Steez. Revolutionizing delivery services across Nigeria.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;