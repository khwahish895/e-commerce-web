import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { INITIAL_PRODUCTS } from '../constants';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const featured = INITIAL_PRODUCTS.filter(p => p.featured);

  return (
    <div className="space-y-24 pb-24">
      <Hero />
      
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <span className="text-teal-600 font-mono text-xs uppercase tracking-widest mb-2 block">
              Curated Selection
            </span>
            <h2 className="text-4xl font-bold tracking-tighter">FEATURED PIECES</h2>
          </div>
          <Button asChild variant="link" className="text-slate-900 group p-0 h-auto">
            <Link to="/shop" className="flex items-center gap-2">
              View all products
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-24 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold tracking-tighter mb-8 leading-[0.9]">
                CRAFTED WITH <br /> <span className="text-teal-400">PRECISION</span>
              </h2>
              <p className="text-slate-400 text-lg mb-10 max-w-lg leading-relaxed">
                Every LUMINA piece is a result of meticulous design thinking. We 
                prioritize longevity, functional clarity, and aesthetic harmony.
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="h-6 w-6 rounded-full border border-teal-500/30 flex items-center justify-center text-teal-400 text-[10px] font-mono">01</div>
                  <div>
                    <h4 className="font-semibold mb-1">Sustainable Materials</h4>
                    <p className="text-sm text-slate-500">Recycled aluminum and ethically sourced glass.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-6 w-6 rounded-full border border-teal-500/30 flex items-center justify-center text-teal-400 text-[10px] font-mono">02</div>
                  <div>
                    <h4 className="font-semibold mb-1">Lifetime Support</h4>
                    <p className="text-sm text-slate-500">Every product is covered by our philosophy of repair.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="h-6 w-6 rounded-full border border-teal-500/30 flex items-center justify-center text-teal-400 text-[10px] font-mono">03</div>
                  <div>
                    <h4 className="font-semibold mb-1">Neural Integration</h4>
                    <p className="text-sm text-slate-500">Smart features that learn your preferences over time.</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 bg-teal-500/10 rounded-full blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1470" 
                alt="Process" 
                className="relative z-10 w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 text-center py-24">
        <h2 className="text-3xl font-bold tracking-tighter mb-4 italic serif">"Design is not just what it looks like and feels like. Design is how it works."</h2>
        <p className="text-muted-foreground uppercase text-xs tracking-widest">— Steve Jobs</p>
      </section>
    </div>
  );
}
