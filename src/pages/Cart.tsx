import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';
import { Button, buttonVariants } from '../components/ui/button';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from 'lucide-react';
import { Separator } from '../components/ui/separator';
import { cn } from '../lib/utils';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="mb-8 flex justify-center">
          <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center">
            <ShoppingCart className="h-10 w-10 text-muted-foreground opacity-50" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tighter mb-4 uppercase">YOUR BAG IS EMPTY</h1>
        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          It seems you haven't discovered your essentials yet. 
          Start exploring our collection.
        </p>
        <Link 
          to="/shop" 
          className={cn(buttonVariants({ className: "rounded-full px-12 h-12 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold" }))}
        >
          BROWSE COLLECTION
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold tracking-tighter mb-12 uppercase">YOUR BAG ({count})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 items-center">
              <div className="h-40 w-32 rounded-2xl overflow-hidden bg-muted flex-shrink-0">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-grow space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold uppercase">{item.name}</h3>
                    <p className="text-sm text-muted-foreground uppercase tracking-widest italic">In Stock</p>
                  </div>
                  <p className="text-lg font-bold">${item.price}</p>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center border rounded-full px-2 py-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-full"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 rounded-full"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive transition-colors"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-muted/30 rounded-3xl p-8 h-fit space-y-6">
          <h2 className="text-xl font-bold uppercase tracking-tight">Summary</h2>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold">Subtotal</span>
              <span className="font-bold">${total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold">Logistics</span>
              <span className="text-teal-600 font-bold uppercase text-[10px]">Complimentary</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground uppercase tracking-widest text-[10px] font-bold">Estimated Tax</span>
              <span className="font-bold">$0.00</span>
            </div>
            <Separator className="bg-slate-200" />
            <div className="flex justify-between text-xl font-bold uppercase tracking-tight">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
          <Link 
            to="/checkout" 
            className={cn(buttonVariants({ className: "w-full h-14 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-bold group flex items-center justify-center gap-2 uppercase tracking-widest text-xs" }))}
          >
            Proceed to secure checkout
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-[10px] text-center text-muted-foreground uppercase tracking-wider">
            Secure payments processed by Stripe
          </p>
        </aside>
      </div>
    </div>
  );
}
