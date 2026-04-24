import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ShieldCheck, CreditCard, Lock } from 'lucide-react';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    address: '',
    city: '',
    zip: '',
    country: 'USA'
  });

  const handleStripeCheckout = async () => {
    if (!shippingInfo.address || !shippingInfo.city || !shippingInfo.zip) {
      toast.error('Please complete all shipping fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          successUrl: `${window.location.origin}/profile?checkout=success`,
          cancelUrl: `${window.location.origin}/cart`,
          customerEmail: shippingInfo.email
        })
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error('Payment initialization failed');
      }
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong during checkout');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold tracking-tighter mb-8 flex items-center gap-3 underline decoration-teal-500 underline-offset-8">
              <span className="text-xs font-mono bg-slate-950 text-white p-1 rounded">01</span>
              SHIPPING LOGISTICS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Full Name</label>
                <Input 
                  value={shippingInfo.name} 
                  onChange={e => setShippingInfo({...shippingInfo, name: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Street Address</label>
                <Input 
                  placeholder="Street, apartment, suite..." 
                  value={shippingInfo.address}
                  onChange={e => setShippingInfo({...shippingInfo, address: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">City / Urban Center</label>
                <Input 
                  value={shippingInfo.city}
                  onChange={e => setShippingInfo({...shippingInfo, city: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Postal Code</label>
                <Input 
                  value={shippingInfo.zip}
                  onChange={e => setShippingInfo({...shippingInfo, zip: e.target.value})}
                  className="rounded-xl"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tighter mb-8 flex items-center gap-3 underline decoration-teal-500 underline-offset-8">
              <span className="text-xs font-mono bg-slate-950 text-white p-1 rounded">02</span>
              SECURE PAYMENT
            </h2>
            <div className="bg-muted/30 p-8 rounded-3xl border border-dashed border-slate-300">
               <div className="flex items-center gap-4 text-slate-600 mb-4">
                  <CreditCard className="h-8 w-8" />
                  <div>
                    <h4 className="font-bold uppercase tracking-tight text-sm">STRIPE CONNECTED</h4>
                    <p className="text-xs">Pay securely with card, Apple Pay, or Google Pay.</p>
                  </div>
               </div>
               <p className="text-xs text-muted-foreground italic mb-6">
                 Clicking "Finalize Purchase" will redirect you to our encrypted payment gateway.
               </p>
               <Button 
                onClick={handleStripeCheckout} 
                disabled={loading}
                className="w-full h-14 rounded-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold uppercase tracking-widest text-xs"
               >
                 {loading ? 'Initializing Secure Tunnel...' : 'Finalize Purchase'}
               </Button>
            </div>
          </section>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24">
          <div className="bg-slate-950 text-white p-8 rounded-3xl space-y-6 shadow-2xl">
            <h3 className="text-lg font-bold uppercase tracking-widest flex items-center gap-2">
              <Lock className="h-4 w-4 text-teal-400" />
              Order Manifest
            </h3>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="h-16 w-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-xs font-bold uppercase line-clamp-1">{item.name}</h4>
                    <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-bold">${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-slate-800 pt-6 space-y-2">
               <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                 <span>Subtotal</span>
                 <span>${total}</span>
               </div>
               <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                 <span>Logistics</span>
                 <span className="text-teal-400">Included</span>
               </div>
               <div className="flex justify-between text-xl font-bold uppercase tracking-tighter pt-4 border-t border-slate-800">
                 <span>Total Investment</span>
                 <span>${total}</span>
               </div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-white shadow-sm">
             <ShieldCheck className="h-10 w-10 text-teal-500" />
             <div>
               <h5 className="font-bold text-xs uppercase">Lumina Integrity Shield</h5>
               <p className="text-[10px] text-muted-foreground">Certified secure transaction environment.</p>
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
