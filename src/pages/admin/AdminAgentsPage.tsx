import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  User,
  Edit,
  Search,
  BarChart3,
  Users,
  CheckCircle,
  Clock,
  MapPin,
  TrendingUp,
  AlertCircle,
  Shield
} from "lucide-react";

const AdminAgentsPage = () => {
  const agents = [
    {
      id: "A001",
      name: "Sarah Johnson",
      phone: "+234 8011 444 444",
      role: "Support Agent",
      location: "Lagos Island",
      status: "active",
      tickets: 156,
      rating: 4.8
    },
    {
      id: "A002",
      name: "Michael Chen",
      phone: "+234 8022 555 555", 
      role: "Sales Agent",
      location: "Ikeja",
      status: "busy",
      tickets: 203,
      rating: 4.9
    },
    {
      id: "A003",
      name: "Amara Okafor",
      phone: "+234 8033 666 666",
      role: "Technical Agent", 
      location: "Victoria Island",
      status: "offline",
      tickets: 89,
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
        <h2 className="text-2xl font-bold text-foreground">Support Agents</h2>
        <Button className="bg-gradient-primary hover:opacity-90">
          Add New Agent
        </Button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Agents</p>
                <p className="text-2xl font-bold text-foreground">{agents.length}</p>
                <p className="text-xs text-success">+1 this week</p>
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
                <p className="text-2xl font-bold text-success">{agents.filter(a => a.status === "active").length}</p>
                <p className="text-xs text-muted-foreground">Online agents</p>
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
                <p className="text-2xl font-bold text-warning">{agents.filter(a => a.status === "busy").length}</p>
                <p className="text-xs text-muted-foreground">Handling tickets</p>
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
                <p className="text-2xl font-bold text-foreground">4.8</p>
                <p className="text-xs text-success">⭐⭐⭐⭐⭐</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all-agents" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all-agents" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            All Agents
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

        <TabsContent value="all-agents" className="space-y-6 mt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search agents by name, phone, or role..." className="pl-10" />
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
            <Select defaultValue="all-roles">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-roles">All Roles</SelectItem>
                <SelectItem value="support">Support Agent</SelectItem>
                <SelectItem value="sales">Sales Agent</SelectItem>
                <SelectItem value="technical">Technical Agent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {agents.map((agent) => (
              <Card key={agent.id} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-accent text-accent-foreground">
                          {agent.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-foreground">{agent.name}</h4>
                        <p className="text-sm text-muted-foreground">{agent.phone}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Shield className="h-3 w-3" />
                          {agent.role} • {agent.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground">{agent.tickets}</p>
                        <p className="text-xs text-muted-foreground">Tickets</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground">{agent.rating}</p>
                        <p className="text-xs text-muted-foreground">Rating</p>
                      </div>
                      <Badge variant={getStatusColor(agent.status)}>
                        {agent.status}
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
                <CardDescription>Agents with highest ratings and ticket resolution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agents.sort((a, b) => b.rating - a.rating).map((agent, index) => (
                    <div key={agent.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-primary">#{index + 1}</span>
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                            {agent.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{agent.name}</p>
                          <p className="text-sm text-muted-foreground">{agent.tickets} tickets</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">{agent.rating}</p>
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
                <CardDescription>Overall agent performance statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Tickets per Agent</span>
                  <span className="font-medium text-foreground">{Math.round(agents.reduce((acc, a) => acc + a.tickets, 0) / agents.length)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Rating</span>
                  <span className="font-medium text-foreground">{(agents.reduce((acc, a) => acc + a.rating, 0) / agents.length).toFixed(1)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Rate</span>
                  <span className="font-medium text-success">{Math.round((agents.filter(a => a.status === "active").length / agents.length) * 100)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Tickets Handled</span>
                  <span className="font-medium text-foreground">{agents.reduce((acc, a) => acc + a.tickets, 0)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="locations" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Agent Locations</CardTitle>
              <CardDescription>Distribution of agents across different areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from(new Set(agents.map(a => a.location))).map((location) => {
                  const locationAgents = agents.filter(a => a.location === location);
                  return (
                    <div key={location} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <div>
                          <h4 className="font-medium text-foreground">{location}</h4>
                          <p className="text-sm text-muted-foreground">{locationAgents.length} agents in this area</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <p className="text-sm font-medium text-success">{locationAgents.filter(a => a.status === "active").length}</p>
                          <p className="text-xs text-muted-foreground">Active</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-warning">{locationAgents.filter(a => a.status === "busy").length}</p>
                          <p className="text-xs text-muted-foreground">Busy</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-secondary">{locationAgents.filter(a => a.status === "offline").length}</p>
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
              <CardTitle>Agent Issues & Reports</CardTitle>
              <CardDescription>Track and manage agent-related issues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: "I001", agent: "Sarah Johnson", issue: "Customer escalation complaint", status: "pending", time: "2 hours ago", severity: "medium" },
                  { id: "I002", agent: "Michael Chen", issue: "System access issue", status: "investigating", time: "1 day ago", severity: "high" },
                  { id: "I003", agent: "Amara Okafor", issue: "Training completion required", status: "resolved", time: "3 days ago", severity: "low" },
                ].map((issue) => (
                  <div key={issue.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <AlertCircle className={`h-5 w-5 ${
                        issue.severity === "high" ? "text-destructive" :
                        issue.severity === "medium" ? "text-warning" :
                        "text-muted-foreground"
                      }`} />
                      <div>
                        <h4 className="font-medium text-foreground">{issue.agent}</h4>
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

export default AdminAgentsPage;