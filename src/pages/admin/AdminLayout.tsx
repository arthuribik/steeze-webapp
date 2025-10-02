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
  Users, 
  Truck, 
  Settings,
  BarChart3,
  CreditCard,
  LogOut,
  Bell,
  User,
  Package
} from "lucide-react";

const AdminLayout = () => {
  const location = useLocation();

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3, path: "/admin/dashboard" },
    { id: "users", label: "User mgt", icon: Users, path: "/admin/users" },
    { id: "riders", label: "Riders", icon: Truck, path: "/admin/riders" },
    { id: "agents", label: "Agents", icon: User, path: "/admin/agents" },
    { id: "inventory", label: "Inventory", icon: Package, path: "/admin/inventory" },
    { id: "transactions", label: "Transactions", icon: CreditCard, path: "/admin/transactions" },
    { id: "settings", label: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen w-full bg-gradient-surface flex">
        <Sidebar className="border-r border-border bg-slate-900 text-slate-100">
          <SidebarHeader className="p-4 border-b border-slate-700 bg-slate-900">
            <div className="flex items-center gap-3">
              <img 
                src="/steeze-uploads/d5c38d40-f02e-4369-bf9b-924659731e92.png" 
                alt="Steez Logo" 
                className="w-8 h-8"
              />
              <div>
                <h2 className="text-lg font-bold text-slate-100">Steez Admin</h2>
                <p className="text-xs text-slate-400">Platform Management</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="bg-slate-900 flex flex-col">
            <SidebarGroup>
              <SidebarGroupLabel className="text-slate-300">Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        asChild
                        isActive={location.pathname === item.path}
                        className="hover:bg-slate-800 data-[active=true]:bg-primary data-[active=true]:text-primary-foreground text-slate-200"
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
            <div className="mt-auto p-4 border-t border-slate-700">
              <Button 
                variant="ghost" 
                className="w-full justify-start text-slate-200 hover:bg-slate-800 hover:text-slate-100"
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
                <Link to="/admin/messages" className="relative">
                  <Button variant="outline" size="sm" className="relative">
                    <Bell className="h-4 w-4" />
                    {/* Pulsating badge */}
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-pulse">
                      <span className="absolute inset-0 rounded-full bg-red-500 animate-ping"></span>
                    </span>
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-3 p-2 hover:bg-accent/50">
                      <Avatar>
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-primary text-primary-foreground">AD</AvatarFallback>
                      </Avatar>
                      <div className="text-left">
                        <p className="text-sm font-medium">Admin User</p>
                        <p className="text-xs text-muted-foreground">System Administrator</p>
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
                    <DropdownMenuItem className="cursor-pointer text-red-600">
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

export default AdminLayout;