import React from "react";
import { Scissors, Phone, MapPin, Mail, Award, Key } from "lucide-react";

interface HeaderProps {
  onNavClick: (view: string) => void;
  currentView: string;
}

export default function Header({ onNavClick, currentView }: HeaderProps) {
  return (
    <header className="w-full bg-[#050e1d] text-white border-b border-gold-600/30 sticky top-0 z-50">
      {/* Top Bar for Contacts */}
      <div className="w-full bg-gold-900/40 border-b border-gold-600/10 py-1.5 px-4 md:px-8 text-xs font-sans tracking-wider flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-4 text-gold-200">
          <a href="tel:9159460780" className="flex items-center gap-1.5 hover:text-gold-300 transition-colors">
            <Phone size={12} className="text-gold-400" />
            <span>+91 91594 60780</span>
          </a>
          <span className="hidden sm:inline text-gold-700">|</span>
          <a href="mailto:kaviya.d2004@gmail.com" className="flex items-center gap-1.5 hover:text-gold-300 transition-colors hidden sm:flex">
            <Mail size={12} className="text-gold-400" />
            <span>kaviya.d2004@gmail.com</span>
          </a>
        </div>
        <div className="flex items-center gap-1 text-gold-200/90 text-center sm:text-right">
          <MapPin size={12} className="text-gold-400" />
          <span>2/8 East Kudi Street, Koyampalli, Karur</span>
        </div>
      </div>

      {/* Main Header navigation */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavClick("home")}
          className="flex items-center gap-2.5 cursor-pointer group"
          id="header-brand-logo"
        >
          <div className="bg-gradient-to-br from-gold-400 to-gold-600 p-2 rounded-lg border border-gold-300/40 group-hover:scale-105 transition-all shadow-md shadow-gold-500/10">
            <Scissors className="text-royal-950 stroke-[1.8]" size={20} />
          </div>
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-wider bg-gradient-to-r from-gold-200 via-gold-400 to-gold-100 bg-clip-text text-transparent">
              GEETHA TAILOR SHOP
            </h1>
            <p className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-gold-300/80 -mt-0.5">
              Bespoke Royal Tailoring
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-widest font-sans font-medium text-gray-300">
          {[
            { id: "home", label: "Home" },
            { id: "gallery", label: "Gallery" },
            { id: "pricing", label: "Pricing & Calculator" },
            { id: "billing", label: "Bill Generator" },
            { id: "booking", label: "Book Fitting" },
            { id: "reviews", label: "Reviews" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className={`hover:text-gold-300 transition-colors py-1 border-b-2 transition-all ${
                currentView === item.id 
                  ? "text-gold-400 border-gold-400" 
                  : "border-transparent"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Call to Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavClick("admin")}
            className={`p-2 rounded-lg border text-xs tracking-wider uppercase font-sans font-medium transition-all flex items-center gap-1.5 ${
              currentView === "admin"
                ? "bg-gold-500/20 text-gold-300 border-gold-400"
                : "border-gold-600/30 text-gold-400/90 hover:bg-gold-500/10 hover:border-gold-500/50"
            }`}
            title="Admin Dashboard"
            id="admin-dashboard-btn"
          >
            <Key size={14} className="text-gold-400" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          <button
            onClick={() => onNavClick("booking")}
            className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-royal-950 px-4 py-2 rounded-lg text-xs md:text-sm tracking-wider uppercase font-sans font-bold shadow-lg shadow-gold-500/15 border border-gold-300/40 transition-all hover:scale-[1.02] active:scale-95"
            id="book-consultation-btn"
          >
            Book Fitting
          </button>
        </div>
      </div>
    </header>
  );
}
