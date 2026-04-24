import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button, buttonVariants } from '../components/ui/button';
import { LogOut, User, Package, Settings, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { cn } from '../lib/utils';

export default function Profile() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return <div className="container mx-auto px-4 py-24">Synchronizing...</div>;
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">AUTHENTICATION REQUIRED</h1>
        <p className="text-muted-foreground mb-8">Please connect your identity to view your profile.</p>
        <Link 
          to="/" 
          className={cn(buttonVariants({ className: "rounded-full px-8" }))}
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
        <div className="h-32 w-32 rounded-full overflow-hidden bg-muted flex-shrink-0 border-4 border-white shadow-xl">
          <img src={user.photoURL || ''} alt={user.displayName || ''} className="h-full w-full object-cover" />
        </div>
        <div className="flex-grow space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter uppercase">{user.displayName}</h1>
          <p className="text-muted-foreground">{user.email}</p>
          <div className="flex gap-2 pt-2">
             <Button variant="outline" size="sm" className="rounded-full h-8 text-[10px] uppercase tracking-widest px-4 border-slate-200">Edit Profile</Button>
             <Button variant="ghost" size="sm" onClick={logout} className="rounded-full h-8 text-[10px] uppercase tracking-widest px-4 text-destructive">Logout</Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-12 p-0 gap-8">
          <TabsTrigger value="orders" className="rounded-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:border-teal-500 px-0 font-bold text-xs uppercase tracking-widest">Order History</TabsTrigger>
          <TabsTrigger value="wishlist" className="rounded-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:border-teal-500 px-0 font-bold text-xs uppercase tracking-widest">Wishlist</TabsTrigger>
          <TabsTrigger value="settings" className="rounded-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:border-teal-500 px-0 font-bold text-xs uppercase tracking-widest">Security</TabsTrigger>
        </TabsList>
        
        <TabsContent value="orders" className="py-8">
          <div className="space-y-4">
             <div className="bg-muted/30 p-12 rounded-3xl text-center border border-dashed border-slate-300">
                <Package className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">No active manifestations found</p>
                <p className="text-xs text-muted-foreground mt-2">Your purchase history will materialize here.</p>
             </div>
          </div>
        </TabsContent>

        <TabsContent value="wishlist" className="py-8">
           <p className="text-muted-foreground text-center py-12 italic">Your heart's desires are currently empty.</p>
        </TabsContent>

        <TabsContent value="settings" className="py-8">
           <Card className="rounded-3xl border-slate-100 shadow-sm overflow-hidden">
             <CardHeader className="bg-slate-50 border-b border-slate-100">
               <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                 <Settings className="h-4 w-4" />
                 Account Infrastructure
               </CardTitle>
             </CardHeader>
             <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <div>
                    <h5 className="text-sm font-bold">Email Verification</h5>
                    <p className="text-xs text-muted-foreground">{user.emailVerified ? 'Identity Verified' : 'Pending Verification'}</p>
                  </div>
                  <span className={`h-2 w-2 rounded-full ${user.emailVerified ? 'bg-teal-500' : 'bg-yellow-500'}`} />
                </div>
                <div className="flex justify-between items-center py-2">
                  <div>
                    <h5 className="text-sm font-bold">UID</h5>
                    <p className="text-[10px] font-mono text-muted-foreground tracking-tighter">{user.uid}</p>
                  </div>
                </div>
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
