import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  CheckCircle,
  AlertCircle,
  Search,
  Eye,
  Edit
} from "lucide-react";

const AdminUsersPage = () => {
  const [visibleData, setVisibleData] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "success";
      case "pending": return "warning";
      case "suspended": return "warning";
      default: return "secondary";
    }
  };

  const redactEmail = (email: string) => {
    const [name, domain] = email.split('@');
    return `${name.substring(0, 2)}***@${domain}`;
  };

  const redactPhone = (phone: string) => {
    return phone.replace(/\d(?=\d{4})/g, '*');
  };

  const toggleDataVisibility = (userId: string) => {
    setVisibleData(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const users = [
    { id: "U001", name: "John Customer", email: "john@email.com", phone: "+234 8012 345 678", status: "active", orders: 45, joined: "2 months ago" },
    { id: "U002", name: "Mary Client", email: "mary@email.com", phone: "+234 8098 765 432", status: "active", orders: 23, joined: "1 month ago" },
    { id: "U003", name: "James User", email: "james@email.com", phone: "+234 8076 543 210", status: "suspended", orders: 12, joined: "3 weeks ago" },
  ];

  return (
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

      {/* Tabs and Search */}
      <Tabs defaultValue="all" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">All Users</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="suspended">Suspended</TabsTrigger>
            <TabsTrigger value="banned">Banned</TabsTrigger>
          </TabsList>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search users..." className="pl-10 w-64" />
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          {users.map((user) => (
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
                      <h4 
                        className="font-medium text-foreground cursor-pointer hover:text-primary transition-colors"
                        onClick={() => navigate(`/admin/users/${user.id}`)}
                      >
                        {user.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {visibleData[user.id] ? user.email : redactEmail(user.email)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {visibleData[user.id] ? user.phone : redactPhone(user.phone)}
                      </p>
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
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleDataVisibility(user.id)}
                      >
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
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          {users.filter(user => user.status === 'active').map((user) => (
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
                      <h4 
                        className="font-medium text-foreground cursor-pointer hover:text-primary transition-colors"
                        onClick={() => navigate(`/admin/users/${user.id}`)}
                      >
                        {user.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {visibleData[user.id] ? user.email : redactEmail(user.email)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {visibleData[user.id] ? user.phone : redactPhone(user.phone)}
                      </p>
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
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleDataVisibility(user.id)}
                      >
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
        </TabsContent>

        <TabsContent value="suspended" className="space-y-4">
          {users.filter(user => user.status === 'suspended').map((user) => (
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
                      <h4 
                        className="font-medium text-foreground cursor-pointer hover:text-primary transition-colors"
                        onClick={() => navigate(`/admin/users/${user.id}`)}
                      >
                        {user.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {visibleData[user.id] ? user.email : redactEmail(user.email)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {visibleData[user.id] ? user.phone : redactPhone(user.phone)}
                      </p>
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
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleDataVisibility(user.id)}
                      >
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
        </TabsContent>

        <TabsContent value="banned" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            No banned users found
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminUsersPage;