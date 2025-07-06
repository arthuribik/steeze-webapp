import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, Plus, Search, Edit, Trash2, AlertTriangle } from "lucide-react";

const BusinessInventoryPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const inventory = [
    { 
      id: 1, 
      name: "12.5kg Gas Cylinder", 
      stock: 45, 
      price: 8500, 
      status: "in-stock",
      category: "Gas Cylinders",
      sku: "GC-125",
      reorderLevel: 10
    },
    { 
      id: 2, 
      name: "6kg Gas Cylinder", 
      stock: 8, 
      price: 4500, 
      status: "low-stock",
      category: "Gas Cylinders",
      sku: "GC-06",
      reorderLevel: 15
    },
    { 
      id: 3, 
      name: "3kg Gas Cylinder", 
      stock: 0, 
      price: 2800, 
      status: "out-of-stock",
      category: "Gas Cylinders",
      sku: "GC-03",
      reorderLevel: 20
    },
    { 
      id: 4, 
      name: "Gas Regulator", 
      stock: 25, 
      price: 3200, 
      status: "in-stock",
      category: "Accessories",
      sku: "ACC-REG",
      reorderLevel: 5
    },
    { 
      id: 5, 
      name: "Gas Hose", 
      stock: 12, 
      price: 1500, 
      status: "in-stock",
      category: "Accessories",
      sku: "ACC-HOSE",
      reorderLevel: 10
    }
  ];

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusInfo = (status: string, stock: number, reorderLevel: number) => {
    if (stock === 0) {
      return { variant: "destructive" as const, label: "Out of Stock", icon: <AlertTriangle className="h-3 w-3" /> };
    } else if (stock <= reorderLevel) {
      return { variant: "warning" as const, label: "Low Stock", icon: <AlertTriangle className="h-3 w-3" /> };
    } else {
      return { variant: "default" as const, label: "In Stock", icon: null };
    }
  };

  const totalValue = inventory.reduce((sum, item) => sum + (item.stock * item.price), 0);
  const lowStockItems = inventory.filter(item => item.stock <= item.reorderLevel && item.stock > 0).length;
  const outOfStockItems = inventory.filter(item => item.stock === 0).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
        <p className="text-muted-foreground">Manage your gas cylinders and accessories inventory</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Items</p>
                <p className="text-2xl font-bold text-foreground">{inventory.length}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Inventory Value</p>
                <p className="text-2xl font-bold text-foreground">₦{totalValue.toLocaleString()}</p>
              </div>
              <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                <span className="text-success font-bold">₦</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-2xl font-bold text-warning">{lowStockItems}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold text-destructive">{outOfStockItems}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Add New Item */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search inventory by name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button className="bg-gradient-primary hover:opacity-90">
              <Plus className="h-4 w-4 mr-2" />
              Add New Item
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Inventory List */}
      <div className="grid gap-4">
        {filteredInventory.map((item) => {
          const statusInfo = getStatusInfo(item.status, item.stock, item.reorderLevel);
          
          return (
            <Card key={item.id} className="shadow-card hover:shadow-elegant transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                      <Package className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">{item.category} • SKU: {item.sku}</p>
                      <p className="text-sm text-muted-foreground">₦{item.price.toLocaleString()} per unit</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Stock Level</p>
                      <p className="font-medium text-foreground">{item.stock} units</p>
                      <p className="text-xs text-muted-foreground">Reorder at {item.reorderLevel}</p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <Badge variant={statusInfo.variant} className="flex items-center gap-1">
                        {statusInfo.icon}
                        {statusInfo.label}
                      </Badge>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Value</p>
                        <p className="text-sm font-medium text-foreground">₦{(item.stock * item.price).toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive hover:text-destructive-foreground">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredInventory.length === 0 && (
        <Card className="shadow-card">
          <CardContent className="p-12 text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No items found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or add new inventory items.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BusinessInventoryPage;