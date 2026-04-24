import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, buttonVariants } from '../components/ui/button';
import { INITIAL_PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { 
  BarChart3, 
  Package, 
  Users, 
  ShoppingBag, 
  Plus, 
  Search, 
  MoreVertical,
  ArrowUpRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';

export default function Admin() {
  const { user, isAdmin, loading } = useAuth();
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  if (loading) return <div className="container mx-auto px-4 py-24 text-center font-mono">Verifying credentials...</div>;
  
  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tighter mb-4">ACCESS DENIED</h1>
        <p className="text-muted-foreground mb-8">Higher authority is required for this interface.</p>
        <Link 
          to="/" 
          className={cn(buttonVariants({ variant: "outline", className: "rounded-full px-8" }))}
        >
          Return Home
        </Link>
      </div>
    );
  }

  const stats = [
    { label: 'Total Revenue', value: '$24,890.00', icon: BarChart3, trend: '+12.5%' },
    { label: 'Active Orders', value: '156', icon: ShoppingBag, trend: '+8.2%' },
    { label: 'Total Users', value: '1,240', icon: Users, trend: '+24.1%' },
    { label: 'Inventory items', value: '52', icon: Package, trend: 'Stable' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase mb-2">Command Center</h1>
          <p className="text-muted-foreground text-sm uppercase tracking-widest italic">Lumina Operational Interface</p>
        </div>
        <Button className="rounded-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-8">
          <Plus className="mr-2 h-4 w-4" />
          NEW PRODUCT
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <Card key={i} className="rounded-3xl border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-muted rounded-2xl group-hover:bg-teal-500/10 transition-colors">
                  <stat.icon className="h-5 w-5 text-slate-600 group-hover:text-teal-600 transition-colors" />
                </div>
                {stat.trend.startsWith('+') && (
                  <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-full flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3" />
                    {stat.trend}
                  </span>
                )}
              </div>
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</h4>
              <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card className="rounded-3xl border-slate-100 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 px-8 py-6">
            <CardTitle className="text-sm font-bold uppercase tracking-widest">Inventory Management</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
              <Input placeholder="Filter inventory..." className="pl-9 h-8 w-48 text-[10px] rounded-full bg-white" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <th className="px-8 py-4">Product</th>
                    <th className="px-4 py-4">Category</th>
                    <th className="px-4 py-4">Stock</th>
                    <th className="px-4 py-4">Price</th>
                    <th className="px-4 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {products.map((product) => (
                    <tr key={product.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                          </div>
                          <span className="font-bold text-sm">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest">{product.category}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`text-xs font-bold ${product.stock < 20 ? 'text-orange-500' : 'text-teal-600'}`}>
                          {product.stock} units
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm font-bold">${product.price}</span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
