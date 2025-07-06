import { Outlet, useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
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
  Package, 
  ShoppingCart, 
  Settings,
  BarChart3,
  LogOut,
  User,
  Store
} from "lucide-react";

const BusinessLayout = () => {
  const location = useLocation();

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3, path: "/business/dashboard" },
    { id: "orders", label: "Orders", icon: ShoppingCart, path: "/business/orders" },
    { id: "inventory", label: "Inventory", icon: Package, path: "/business/inventory" },
    { id: "analytics", label: "Analytics", icon: BarChart3, path: "/business/analytics" },
    { id: "settings", label: "Settings", icon: Settings, path: "/business/settings" },
  ];

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen w-full bg-gradient-surface flex">
        <Sidebar className="border-r border-border bg-primary text-primary-foreground">
          <SidebarHeader className="p-4 border-b border-primary-foreground/20 bg-primary">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
                <Store className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-primary-foreground">Business Portal</h2>
                <p className="text-xs text-primary-foreground/70">Manage Your Business</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="bg-primary flex flex-col">
            <SidebarGroup>
              <SidebarGroupLabel className="text-primary-foreground/70">Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        asChild
                        isActive={location.pathname === item.path}
                        className="hover:bg-primary-foreground/10 data-[active=true]:bg-primary-foreground data-[active=true]:text-primary text-primary-foreground"
                      >
                        <Link to={item.path} className="cursor-pointer">
                          <item.icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            
            {/* Logout Button at Bottom */}
            <div className="mt-auto p-4 border-t border-primary-foreground/20">
              <Button 
                variant="ghost" 
                className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-card border-b border-border shadow-card sticky top-0 z-10">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger className="text-foreground" />
              <div className="flex-1" />
              <div className="flex items-center gap-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-3 p-2 hover:bg-accent/50">
                      <Avatar>
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-primary text-primary-foreground">BU</AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                        <p className="text-sm font-medium">Business Owner</p>
                        <p className="text-xs text-muted-foreground">Swift Gas & Parcel</p>
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-background border shadow-lg z-50" align="end">
                    <DropdownMenuItem className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default BusinessLayout;