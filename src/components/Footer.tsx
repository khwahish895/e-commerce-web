import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="text-white text-2xl font-bold tracking-tighter">LUMINA</h3>
            <p className="text-sm leading-relaxed">
              Redefining modern living through minimalist design and premium quality. 
              Join our community of visionaries.
            </p>
            <div className="flex gap-4">
              <Link to="#" className="hover:text-teal-400 transition-colors"><Instagram className="h-5 w-5" /></Link>
              <Link to="#" className="hover:text-teal-400 transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link to="#" className="hover:text-teal-400 transition-colors"><Twitter className="h-5 w-5" /></Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Collections</Link></li>
              <li><Link to="/shop?category=tech" className="hover:text-white transition-colors">Technology</Link></li>
              <li><Link to="/shop?category=lifestyle" className="hover:text-white transition-colors">Lifestyle</Link></li>
              <li><Link to="/shop?category=home" className="hover:text-white transition-colors">Home Office</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Identity</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Reach Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4" />
                <span>123 Innovation Drive, Silicon Valley</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span>+1 (555) LUMINA-01</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>hello@lumina-store.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between gap-4 text-xs">
          <p>© 2024 LUMINA. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-white">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
