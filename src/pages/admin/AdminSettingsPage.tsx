import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Edit,
  Eye,
  Users,
  Tag,
  FileText,
  Bell,
  Settings
} from "lucide-react";

const AdminSettingsPage = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Platform Settings</h2>
      
      <Tabs defaultValue="vendors" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="vendors" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Vendors
          </TabsTrigger>
          <TabsTrigger value="promotions" className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Promotions
          </TabsTrigger>
          <TabsTrigger value="content" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Content
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="platform" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Platform
          </TabsTrigger>
        </TabsList>

        <TabsContent value="vendors" className="space-y-6 mt-6">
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

        </TabsContent>

        <TabsContent value="promotions" className="space-y-6 mt-6">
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

        </TabsContent>

        <TabsContent value="content" className="space-y-6 mt-6">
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

        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 mt-6">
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

        </TabsContent>

        <TabsContent value="platform" className="space-y-6 mt-6">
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
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSettingsPage;