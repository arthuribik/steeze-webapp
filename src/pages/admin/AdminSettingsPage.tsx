import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { 
  Edit,
  Eye,
  Users,
  Tag,
  FileText,
  Bell,
  Settings,
  DollarSign,
  CreditCard,
  Percent
} from "lucide-react";

// Form schemas
const financeSchema = z.object({
  gasCommission: z.number().min(0).max(100),
  parcelCommission: z.number().min(0).max(100),
  payoutThreshold: z.number().min(0),
  taxRate: z.number().min(0).max(100),
  processingFee: z.number().min(0),
});

const promotionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.enum(["percentage", "fixed"]),
  value: z.number().min(0),
  code: z.string().min(3, "Code must be at least 3 characters"),
  expiryDate: z.string(),
  maxUses: z.number().min(1),
  minOrderValue: z.number().min(0),
});

const notificationSchema = z.object({
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  recipient: z.enum(["all", "users", "vendors", "riders"]),
  priority: z.enum(["low", "medium", "high"]),
  scheduleDate: z.string().optional(),
});

const AdminSettingsPage = () => {
  const financeForm = useForm<z.infer<typeof financeSchema>>({
    resolver: zodResolver(financeSchema),
    defaultValues: {
      gasCommission: 10,
      parcelCommission: 8,
      payoutThreshold: 5000,
      taxRate: 7.5,
      processingFee: 50,
    },
  });

  const promotionForm = useForm<z.infer<typeof promotionSchema>>({
    resolver: zodResolver(promotionSchema),
    defaultValues: {
      name: "",
      type: "percentage",
      value: 0,
      code: "",
      expiryDate: "",
      maxUses: 100,
      minOrderValue: 0,
    },
  });

  const notificationForm = useForm<z.infer<typeof notificationSchema>>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: "",
      message: "",
      recipient: "all",
      priority: "medium",
    },
  });

  const onFinanceSubmit = (values: z.infer<typeof financeSchema>) => {
    toast({
      title: "Finance Settings Updated",
      description: "Platform finance configuration has been saved successfully.",
    });
    console.log(values);
  };

  const onPromotionSubmit = (values: z.infer<typeof promotionSchema>) => {
    toast({
      title: "Promotion Created",
      description: `Promotion "${values.name}" has been created successfully.`,
    });
    console.log(values);
    promotionForm.reset();
  };

  const onNotificationSubmit = (values: z.infer<typeof notificationSchema>) => {
    toast({
      title: "Notification Sent",
      description: `Notification "${values.title}" has been sent to ${values.recipient}.`,
    });
    console.log(values);
    notificationForm.reset();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Platform Settings</h2>
      
      <Tabs defaultValue="finance" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="finance" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Finance
          </TabsTrigger>
          <TabsTrigger value="promotions" className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Promotions
          </TabsTrigger>
          <TabsTrigger value="vendors" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Vendors
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="content" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Content
          </TabsTrigger>
        </TabsList>

        <TabsContent value="finance" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Finance & Commission Settings
              </CardTitle>
              <CardDescription>Configure platform fees, commissions, and payout settings</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...financeForm}>
                <form onSubmit={financeForm.handleSubmit(onFinanceSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={financeForm.control}
                      name="gasCommission"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gas Delivery Commission (%)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormDescription>Commission rate for gas delivery orders</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={financeForm.control}
                      name="parcelCommission"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Parcel Delivery Commission (%)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormDescription>Commission rate for parcel delivery orders</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={financeForm.control}
                      name="payoutThreshold"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Minimum Payout Threshold (₦)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormDescription>Minimum amount before payout to vendors</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={financeForm.control}
                      name="taxRate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tax Rate (%)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormDescription>VAT or applicable tax rate</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={financeForm.control}
                      name="processingFee"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Processing Fee (₦)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormDescription>Fixed processing fee per transaction</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" className="bg-gradient-primary hover:opacity-90">
                    Save Finance Settings
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="promotions" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5" />
                Create New Promotion
              </CardTitle>
              <CardDescription>Set up discount codes and promotional offers</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...promotionForm}>
                <form onSubmit={promotionForm.handleSubmit(onPromotionSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={promotionForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Promotion Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., New User Discount" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={promotionForm.control}
                      name="code"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Promo Code</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., NEWUSER20" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={promotionForm.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Discount Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select discount type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="percentage">Percentage</SelectItem>
                              <SelectItem value="fixed">Fixed Amount</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={promotionForm.control}
                      name="value"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Discount Value</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="e.g., 20 or 500" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormDescription>
                            {promotionForm.watch("type") === "percentage" ? "Percentage discount" : "Fixed amount in ₦"}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={promotionForm.control}
                      name="expiryDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Expiry Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={promotionForm.control}
                      name="maxUses"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Maximum Uses</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(parseInt(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={promotionForm.control}
                      name="minOrderValue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Minimum Order Value (₦)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="0 for no minimum" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" className="bg-gradient-primary hover:opacity-90">
                    Create Promotion
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Vendor Management</CardTitle>
              <CardDescription>Review and manage vendor applications and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Auto-approve verified vendors</h4>
                    <p className="text-sm text-muted-foreground">Automatically approve vendors with verified business documents</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Require business license</h4>
                    <p className="text-sm text-muted-foreground">Mandate business license upload for vendor registration</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Weekly performance reports</h4>
                    <p className="text-sm text-muted-foreground">Send automated performance reports to vendors</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vendor-rating">Minimum vendor rating threshold</Label>
                  <Select defaultValue="4.0">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3.0">3.0 stars</SelectItem>
                      <SelectItem value="3.5">3.5 stars</SelectItem>
                      <SelectItem value="4.0">4.0 stars</SelectItem>
                      <SelectItem value="4.5">4.5 stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="outline" className="w-fit">
                  Save Vendor Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure platform notification preferences and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Push Notifications</h4>
                    <p className="text-sm text-muted-foreground">Enable push notifications for mobile apps</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">Send notifications via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">SMS Notifications</h4>
                    <p className="text-sm text-muted-foreground">Send SMS notifications for critical updates</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Order Status Updates</h4>
                    <p className="text-sm text-muted-foreground">Notify users about order status changes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Payment Confirmations</h4>
                    <p className="text-sm text-muted-foreground">Send payment confirmation messages</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Promotional Notifications</h4>
                    <p className="text-sm text-muted-foreground">Send promotional offers and discounts</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">System Maintenance Alerts</h4>
                    <p className="text-sm text-muted-foreground">Notify users about planned maintenance</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Vendor Notifications</h4>
                    <p className="text-sm text-muted-foreground">Send notifications to vendors about orders and updates</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Rider Dispatch Alerts</h4>
                    <p className="text-sm text-muted-foreground">Alert riders about new delivery assignments</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Weekly Activity Reports</h4>
                    <p className="text-sm text-muted-foreground">Send weekly summary reports to users</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Security Alerts</h4>
                    <p className="text-sm text-muted-foreground">Notify about suspicious activity or security issues</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <h4 className="font-medium text-foreground">Birthday & Anniversary Greetings</h4>
                    <p className="text-sm text-muted-foreground">Send personalized greetings to users</p>
                  </div>
                  <Switch />
                </div>
              </div>
              
              <Button className="bg-gradient-primary hover:opacity-90">
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6 mt-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Content Management</CardTitle>
              <CardDescription>Manage platform content and legal documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">Terms & Conditions</h4>
                    <Badge variant="outline">Last updated: 2 weeks ago</Badge>
                  </div>
                  <Textarea 
                    rows={4}
                    placeholder="Enter terms and conditions content..."
                    defaultValue="By using our platform, you agree to comply with our terms of service..."
                  />
                  <Button variant="outline" size="sm" className="mt-3">
                    Update Terms
                  </Button>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">Privacy Policy</h4>
                    <Badge variant="outline">Last updated: 1 month ago</Badge>
                  </div>
                  <Textarea 
                    rows={4}
                    placeholder="Enter privacy policy content..."
                    defaultValue="We collect and process your personal data to provide our services..."
                  />
                  <Button variant="outline" size="sm" className="mt-3">
                    Update Policy
                  </Button>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">Support FAQ</h4>
                    <Badge variant="outline">45 articles published</Badge>
                  </div>
                  <div className="space-y-2">
                    <Input placeholder="Add new FAQ question..." />
                    <Textarea rows={3} placeholder="Add answer..." />
                  </div>
                  <Button variant="outline" size="sm" className="mt-3">
                    Add FAQ
                  </Button>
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