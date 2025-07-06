import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Truck,
  Edit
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
    </div>
  );
};

export default AdminRidersPage;