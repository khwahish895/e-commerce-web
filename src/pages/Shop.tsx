import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { INITIAL_PRODUCTS, CATEGORIES } from '../constants';
import { Input } from '../components/ui/input';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Shop() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    let filtered = INITIAL_PRODUCTS.filter(p => 
      (activeCategory === 'All' || p.category === activeCategory) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) || 
       p.description.toLowerCase().includes(search.toLowerCase()))
    );

    if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    setProducts(filtered);
  }, [search, activeCategory, sortBy]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">COLLECTION</h1>
        <p className="text-muted-foreground">
          Explore our full range of minimalist essentials. Designed for clarity,
          built for longevity.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 space-y-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search items..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 rounded-full border-muted-foreground/20 focus-visible:ring-teal-500"
            />
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Categories</h3>
            <div className="flex flex-col gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-left text-sm py-1 transition-colors ${
                    activeCategory === cat ? 'text-teal-600 font-bold' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Sort By</h3>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-transparent border border-muted-foreground/20 rounded-lg p-2 text-sm focus:ring-1 focus:ring-teal-500 outline-none"
            >
              <option value="newest">Latest arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-slate-900">{products.length}</span> results
            </p>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria.</p>
              <Button variant="outline" onClick={() => {
                setSearch('');
                setActiveCategory('All');
              }}>
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
