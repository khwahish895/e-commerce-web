import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Button, buttonVariants } from './ui/button';
import { cn } from '../lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

export default function Navbar() {
  const { user, isAdmin, login, logout } = useAuth();
  const { count } = useCart();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Sheet>
            <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon", className: "md:hidden" }))}>
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col gap-4 mt-8">
                <Link to="/" className="text-lg font-semibold">Home</Link>
                <Link to="/shop" className="text-lg font-semibold">Shop</Link>
                <Link to="/about" className="text-lg font-semibold">About</Link>
              </div>
            </SheetContent>
          </Sheet>
          
          <Link to="/" className="text-2xl font-bold tracking-tighter">
            LUMINA
          </Link>
          
          <div className="hidden md:flex gap-6">
            <Link to="/shop" className="text-sm font-medium hover:text-primary transition-colors">
              Collection
            </Link>
            <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
              Philosophy
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-9 h-9 w-64 rounded-full bg-muted border-none text-sm focus:ring-1 focus:ring-primary outline-none"
            />
          </div>

          <Link to="/wishlist" className="p-2 hover:bg-muted rounded-full transition-colors">
            <Heart className="h-5 w-5" />
          </Link>

          <Link to="/cart" className="p-2 hover:bg-muted rounded-full transition-colors relative">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 rounded-full">
                {count}
              </Badge>
            )}
          </Link>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon", className: "rounded-full" }))}>
                <User className="h-5 w-5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="p-0">
                  <Link to="/profile" className="w-full px-2 py-1.5 block">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="p-0">
                  <Link to="/orders" className="w-full px-2 py-1.5 block">Orders</Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem className="p-0">
                    <Link to="/admin" className="w-full px-2 py-1.5 block">Admin Panel</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={login} variant="default" className="rounded-full px-6">
              Connect
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
