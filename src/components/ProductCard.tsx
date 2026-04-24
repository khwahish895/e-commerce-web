import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../contexts/CartContext';
import { Badge } from './ui/badge';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

export default function ProductCard({ id, name, price, image, category, rating }: Product) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
        <Link to={`/product/${id}`}>
          <img 
            src={image} 
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
            <Heart className="h-4 w-4" />
          </Button>
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-full shadow-lg"
            onClick={() => addToCart({ id, name, price, image, quantity: 1 })}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
        {rating >= 4.5 && (
          <Badge className="absolute top-4 left-4 bg-teal-500 text-slate-950 hover:bg-teal-400">
            Top Rated
          </Badge>
        )}
      </div>
      
      <div className="mt-4 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">{category}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold">{rating}</span>
          </div>
        </div>
        <Link to={`/product/${id}`} className="block">
          <h3 className="font-semibold text-slate-900 line-clamp-1 hover:text-teal-600 transition-colors">
            {name}
          </h3>
        </Link>
        <p className="text-lg font-bold">${price}</p>
      </div>
    </motion.div>
  );
}
