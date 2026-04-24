import React from 'react';
import { motion } from 'motion/react';
import { Button, buttonVariants } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2670" 
          alt="Hero" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container relative z-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-teal-400 font-mono tracking-widest uppercase text-xs mb-4 block">
            New Arrival 2024
          </span>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6 leading-[0.9]">
            ESSENCE OF <br /> <span className="text-teal-400">MINIMALISM</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate-400 text-lg mb-8 leading-relaxed">
            Curated collections designed for the modern lifestyle. Precision engineered, 
            premium materials, and timeless aesthetic.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/shop" 
              className={cn(
                buttonVariants({ size: "lg", className: "rounded-full px-8 bg-teal-500 hover:bg-teal-600 text-slate-950 font-semibold group flex items-center gap-2" })
              )}
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/about"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg", className: "rounded-full px-8 border-slate-700 text-white hover:bg-slate-800" })
              )}
            >
              Our Philosophy
            </Link>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-500 text-xs uppercase tracking-widest">
        <div className="w-12 h-px bg-slate-800" />
        Scroll to discover
        <div className="w-12 h-px bg-slate-800" />
      </div>
    </section>
  );
}
