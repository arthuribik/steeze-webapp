import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  TrendingUp,
  Clock,
  CreditCard,
  AlertCircle
} from "lucide-react";

const AdminTransactionsPage = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "success";
      case "pending": return "warning";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Transactions & Payments</h2>
        <div className="flex gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Transactions</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-gradient-primary hover:opacity-90">
            Export Report
          </Button>
        </div>
      </div>

      {/* Transaction Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground">₦12.8M</p>
                <p className="text-xs text-success">+15% this month</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Withdrawals</p>
                <p className="text-2xl font-bold text-warning">₦250K</p>
                <p className="text-xs text-muted-foreground">23 requests</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Commission Earned</p>
                <p className="text-2xl font-bold text-primary">₦1.28M</p>
                <p className="text-xs text-success">10% platform fee</p>
              </div>
              <CreditCard className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Failed Transactions</p>
                <p className="text-2xl font-bold text-destructive">47</p>
                <p className="text-xs text-muted-foreground">2.1% failure rate</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Withdrawal Requests */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pending Withdrawal Requests</CardTitle>
          <CardDescription>Review and approve vendor/rider withdrawal requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: "W001", requester: "Swift Gas Services", type: "Vendor", amount: 45000, date: "2 hours ago", account: "0123456789 - GTBank" },
              { id: "W002", requester: "David Rider", type: "Rider", amount: 15000, date: "5 hours ago", account: "9876543210 - Access Bank" },
              { id: "W003", requester: "Quick Parcel Hub", type: "Vendor", amount: 78000, date: "1 day ago", account: "5555666677 - First Bank" },
            ].map((withdrawal) => (
              <div key={withdrawal.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {withdrawal.requester.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">{withdrawal.requester}</h4>
                    <p className="text-sm text-muted-foreground">{withdrawal.type} • {withdrawal.account}</p>
                    <p className="text-xs text-muted-foreground">{withdrawal.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-medium text-foreground">₦{withdrawal.amount.toLocaleString()}</p>
                    <Badge variant="warning">Pending</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Monitor all platform transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: "T001", customer: "John Customer", vendor: "Swift Gas Services", amount: 17000, commission: 1700, status: "completed", time: "2 mins ago" },
              { id: "T002", customer: "Mary Client", vendor: "Quick Parcel Hub", amount: 2500, commission: 250, status: "completed", time: "15 mins ago" },
              { id: "T003", customer: "James User", vendor: "Express Gas Co.", amount: 8500, commission: 850, status: "pending", time: "1 hour ago" },
            ].map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={getStatusColor(transaction.status)}>
                      {transaction.status}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{transaction.time}</span>
                  </div>
                  <p className="font-medium text-foreground">{transaction.customer} → {transaction.vendor}</p>
                  <p className="text-sm text-muted-foreground">Transaction ID: {transaction.id}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">₦{transaction.amount.toLocaleString()}</p>
                  <p className="text-sm text-success">Commission: ₦{transaction.commission.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminTransactionsPage;