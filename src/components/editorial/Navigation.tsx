'use client';

import Link from 'next/link';
import { Search, Menu, User, Bell } from 'lucide-react';

const CATEGORIES = ['Politics', 'U.S.', 'Opinion', 'Business', 'Entertainment', 'Sports', 'Lifestyle', 'Tech', 'Science', 'Health'];

export function TopNav() {
  return (
    <header className="w-full bg-surface border-b border-border sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-primary text-white text-xs font-bold py-1 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <span className="flex items-center gap-1"><span className="h-2 w-2 bg-accent rounded-full animate-pulse" /> LIVE TV</span>
          <span className="opacity-70 hover:opacity-100 cursor-pointer">Listen</span>
          <span className="opacity-70 hover:opacity-100 cursor-pointer">Newsletters</span>
        </div>
        <div className="flex gap-4">
          <span className="opacity-70 hover:opacity-100 cursor-pointer">Log In</span>
          <span className="opacity-70 hover:opacity-100 cursor-pointer">Subscribe</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-4">
            <button className="md:hidden"><Menu size={24} /></button>
            <Link href="/" className="text-3xl md:text-4xl font-black tracking-tighter text-primary">
              CHRONO<span className="text-accent">NEWS</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex gap-6 font-bold text-[13px] uppercase tracking-wide">
            {CATEGORIES.slice(0, 8).map(cat => (
              <Link key={cat} href={`/category/${cat.toLowerCase()}`} className="hover:text-primary transition-colors hover-underline pb-1">
                {cat}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-foreground hover:text-primary transition-colors"><Search size={20} /></button>
            <button className="text-foreground hover:text-primary transition-colors md:hidden"><User size={20} /></button>
          </div>
        </div>
      </div>
      
      {/* Breaking News Ticker */}
      <div className="bg-accent text-white py-2 px-4 text-sm font-bold flex items-center gap-3">
        <span className="uppercase tracking-widest text-xs bg-white text-accent px-2 py-0.5 rounded-sm">Breaking</span>
        <p className="truncate">Global markets rally as new tech regulations are announced...</p>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8 border-t-[8px] border-primary mt-20">
      <div className="container max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h4 className="font-bold uppercase tracking-wider mb-4 opacity-50">U.S.</h4>
          <ul className="space-y-2 text-sm">
            {['Crime', 'Military', 'Education', 'Terrorism', 'Immigration', 'Economy'].map(i => (
              <li key={i}><Link href="#" className="hover:text-primary transition-colors">{i}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold uppercase tracking-wider mb-4 opacity-50">Politics</h4>
          <ul className="space-y-2 text-sm">
            {['Executive', 'Senate', 'House', 'Judiciary', 'Foreign Policy', 'Polls'].map(i => (
              <li key={i}><Link href="#" className="hover:text-primary transition-colors">{i}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold uppercase tracking-wider mb-4 opacity-50">Business</h4>
          <ul className="space-y-2 text-sm">
            {['Markets', 'Technology', 'Features', 'Economy', 'Real Estate', 'Autos'].map(i => (
              <li key={i}><Link href="#" className="hover:text-primary transition-colors">{i}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold uppercase tracking-wider mb-4 opacity-50">About</h4>
          <ul className="space-y-2 text-sm">
            {['Corporate Info', 'Terms of Use', 'Privacy Policy', 'Careers', 'Contact Us'].map(i => (
              <li key={i}><Link href="#" className="hover:text-primary transition-colors">{i}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container max-w-7xl mx-auto px-4 text-xs opacity-50 flex flex-col md:flex-row justify-between items-center border-t border-white/20 pt-8">
        <p>© 2026 ChronoNews Media Group. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="#">Terms</Link>
          <Link href="#">Privacy</Link>
          <Link href="#">Ad Choices</Link>
        </div>
      </div>
    </footer>
  );
}
