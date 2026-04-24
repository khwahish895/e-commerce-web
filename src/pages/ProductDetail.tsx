import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { INITIAL_PRODUCTS } from '../constants';
import { Button } from '../components/ui/button';
import { useCart } from '../contexts/CartContext';
import { motion } from 'motion/react';
import { Star, ShoppingBag, Heart, Shield, RotateCcw, Truck, MessageSquare } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { GoogleGenAI } from "@google/genai";
import { toast } from 'sonner';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const found = INITIAL_PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      generateAiInsight(found);
    }
    setLoading(false);
  }, [id]);

  const generateAiInsight = async (prod: any) => {
    if (!process.env.GEMINI_API_KEY) return;
    
    setAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Provide a 2-sentence "Designer's Perspective" insightful summary for this product: ${prod.name}. The product description is: ${prod.description}. Focus on why it fits a minimalist lifestyle.`,
      });
      setAiInsight(response.text || '');
    } catch (err) {
      console.error("AI Insight Error:", err);
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) return <div className="container mx-auto px-4 py-24">Loading...</div>;
  if (!product) return <div className="container mx-auto px-4 py-24 text-center">Product not found.</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted shadow-2xl"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-muted cursor-pointer hover:opacity-80 transition-opacity">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="text-teal-600 font-mono text-xs uppercase tracking-widest mb-2 block">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 uppercase">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`} />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating} (124 Reviews)</span>
            </div>
            <p className="text-3xl font-bold mb-6">${product.price}</p>
            <p className="text-slate-600 leading-relaxed mb-8">
              {product.description}
            </p>
          </div>

          {aiInsight && (
            <div className="bg-slate-50 border border-teal-100 p-6 rounded-2xl mb-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <MessageSquare className="h-12 w-12 text-teal-600" />
              </div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-teal-600 mb-2 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                LUMINA AI INSIGHT
              </h4>
              <p className="text-sm italic text-slate-700 leading-relaxed italic">
                "{aiInsight}"
              </p>
            </div>
          )}

          <div className="space-y-6 mb-12">
            <div className="flex gap-4">
              <Button 
                onClick={() => {
                  addToCart({ ...product, quantity: 1 });
                  toast.success(`${product.name} added to cart`);
                }}
                className="flex-grow h-14 rounded-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold text-lg transition-transform active:scale-95"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                ADD TO CART
              </Button>
              <Button variant="outline" size="icon" className="h-14 w-14 rounded-full border-slate-200">
                <Heart className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-8 border-t">
            <div className="flex items-start gap-3">
              <Truck className="h-5 w-5 text-teal-600" />
              <div>
                <h5 className="text-sm font-bold">Free Logistics</h5>
                <p className="text-xs text-muted-foreground">Complimentary worldwide delivery.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="h-5 w-5 text-teal-600" />
              <div>
                <h5 className="text-sm font-bold">Simple Returns</h5>
                <p className="text-xs text-muted-foreground">30-day extended trial period.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24">
        <Tabs defaultValue="specs" className="w-full">
          <TabsList className="w-full justify-start bg-transparent border-b rounded-none h-12 p-0 gap-8">
            <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:border-teal-500 px-0 font-bold text-xs uppercase tracking-widest">Specifications</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:bg-transparent data-[state=active]:border-teal-500 px-0 font-bold text-xs uppercase tracking-widest">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="specs" className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
              <div className="space-y-4">
                <h4 className="font-bold border-b pb-2">Technical Details</h4>
                <div className="flex justify-between text-sm py-1">
                  <span className="text-muted-foreground">Dimensions</span>
                  <span className="font-medium">24 x 18 x 12 cm</span>
                </div>
                <div className="flex justify-between text-sm py-1">
                  <span className="text-muted-foreground">Weight</span>
                  <span className="font-medium">0.85 kg</span>
                </div>
                <div className="flex justify-between text-sm py-1">
                  <span className="text-muted-foreground">Material</span>
                  <span className="font-medium">Anodized Space-Grade Aluminum</span>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold border-b pb-2">Connectivity</h4>
                <div className="flex justify-between text-sm py-1">
                  <span className="text-muted-foreground">Bluetooth</span>
                  <span className="font-medium">5.3 Lossless</span>
                </div>
                <div className="flex justify-between text-sm py-1">
                  <span className="text-muted-foreground">Battery Life</span>
                  <span className="font-medium">Up to 48 hours</span>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="py-12">
             <p className="text-muted-foreground italic">Community thoughts are being synthesized...</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
