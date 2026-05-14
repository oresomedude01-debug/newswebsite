'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Search, Bell, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'border-b border-border/40 bg-background/80 py-3 backdrop-blur-xl' : 'bg-transparent py-6'}`}>
      <div className="container flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2 text-2xl font-black tracking-tighter" aria-label="ChronoNews Home">
          <motion.div
            animate={{ rotate: isScrolled ? 360 : 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary"
          >
            <Sparkles size={28} />
          </motion.div>
          <span className="transition-colors group-hover:text-primary">
            CHRONO<span className="text-primary">NEWS</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 text-xs font-bold uppercase tracking-widest md:flex" aria-label="Main Navigation">
          {['World', 'Politics', 'Tech', 'Culture'].map((item) => (
            <Link 
              key={item} 
              href={`/${item.toLowerCase()}`} 
              className="relative py-2 transition-colors hover:text-primary group"
            >
              {item}
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          
          <div className="ml-4 flex items-center gap-2 border-l border-border pl-8">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary" aria-label="Search">
              <Search size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary" aria-label="Notifications">
              <Bell size={20} />
            </Button>
            <Button className="ml-4 rounded-full px-6 font-bold shadow-lg shadow-primary/20">
              Subscribe
            </Button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <Button 
          variant="ghost" 
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-border bg-background md:hidden"
          >
            <div className="container flex flex-col gap-6 py-8">
              {['World', 'Politics', 'Tech', 'Culture'].map((item) => (
                <Link 
                  key={item} 
                  href={`/${item.toLowerCase()}`} 
                  className="text-2xl font-black tracking-tight"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <hr className="border-border" />
              <div className="flex flex-col gap-4">
                <Button className="w-full rounded-2xl py-6 text-lg font-bold">Subscribe Now</Button>
                <div className="flex justify-center gap-6 pt-4">
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full border border-border"><Search size={24} /></Button>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full border border-border"><Bell size={24} /></Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
