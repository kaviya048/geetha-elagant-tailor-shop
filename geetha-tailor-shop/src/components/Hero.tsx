import React, { useState, useEffect } from "react";
import { Scissors, Award, Star, ShieldCheck, Heart, Sparkles, MessageSquare, ArrowRight } from "lucide-react";

interface HeroProps {
  onNavClick: (view: string) => void;
}

export default function Hero({ onNavClick }: HeroProps) {
  const slogans = [
    "Stitching Style, Creating Smiles",
    "Elegance in Every Stitch, Grace in Every Thread.",
    "Where Fabric Meets Royal Perfection.",
    "Tailoring Your Dreams into Reality.",
    "Your Vision, Our Masterpiece."
  ];

  const [currentSloganIdx, setCurrentSloganIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSloganIdx((prev) => (prev + 1) % slogans.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-royal-950 via-royal-900 to-royal-950 py-16 md:py-24 border-b border-gold-600/20">
      {/* Decorative Golden Ambient Ornaments and Sewing Patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0ea5e9 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative stitching border lines around the hero top */}
      <div className="w-full border-t border-dashed border-gold-400/30 absolute top-2 left-0 h-0" />
      <div className="w-full border-t border-dashed border-gold-400/30 absolute bottom-2 left-0 h-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left text column */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-gold-900/10 border border-gold-500/30 px-3.5 py-1.5 rounded-full text-xs text-gold-600 font-sans tracking-widest uppercase">
            <Sparkles size={13} className="text-gold-500 animate-pulse" />
            <span>Premium Ladies Bespoke Tailoring in Karur</span>
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black leading-[1.1]">
              Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 via-gold-600 to-gold-400">Royal Fits</span> For Every Occasion
            </h1>
            
            {/* Dynamic Slogan with smooth transition */}
            <div className="h-12 md:h-16 flex items-center justify-center lg:justify-start">
              <p className="font-serif italic text-lg md:text-2xl text-gold-600 tracking-wide transition-opacity duration-500 animate-fade-in">
                "{slogans[currentSloganIdx]}"
              </p>
            </div>
          </div>

          <p className="font-sans text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Welcome to <strong className="text-gold-600 font-semibold">Geetha Tailor Shop</strong>, where premium craftsmanship meets modern couture. Led by <strong className="text-black font-semibold">GEETHA D</strong>, we specialize in high-precision boutique stitching, intricate handcrafted Aari Work blouses, luxury embroidery, custom Salwar suits (Sudi), and premium wedding designer wear.
          </p>

          {/* Quick Stats Grid with sewing dash borders */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-dashed border-gold-400/30 max-w-lg mx-auto lg:mx-0 text-center">
            <div>
              <p className="font-serif text-2xl md:text-3xl font-bold text-gold-600">₹150+</p>
              <p className="font-sans text-[10px] md:text-xs uppercase tracking-wider text-gray-500">Perfect Stitch Rate</p>
            </div>
            <div className="border-x border-dashed border-gold-400/30">
              <p className="font-serif text-2xl md:text-3xl font-bold text-gold-600">100%</p>
              <p className="font-sans text-[10px] md:text-xs uppercase tracking-wider text-gray-500">Accurate Fit Promise</p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl font-bold text-gold-600">24Hr</p>
              <p className="font-sans text-[10px] md:text-xs uppercase tracking-wider text-gray-500">Fast Bookings</p>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => onNavClick("booking")}
              className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black px-8 py-3.5 rounded-lg text-sm tracking-wider uppercase font-sans font-bold shadow-md border border-gold-300/40 transition-all hover:scale-[1.02]"
            >
              Book Custom Fitting
            </button>
            <button
              onClick={() => onNavClick("gallery")}
              className="border border-gold-500/50 hover:bg-gold-500/10 text-gold-600 px-6 py-3.5 rounded-lg text-sm tracking-wider uppercase font-sans font-semibold transition-all flex items-center gap-2"
            >
              <span>Explore Gallery</span>
              <ArrowRight size={15} className="text-gold-500" />
            </button>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2 text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <Award size={14} className="text-gold-500" />
              <span>Bespoke Master Tailoring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star size={14} className="text-gold-500 fill-gold-500" />
              <span>Owner: GEETHA D</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-gold-500" />
              <span>UPI Accepted (9159460780)</span>
            </div>
          </div>
        </div>

        {/* Right showcase column with custom design collage */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          <div className="relative mx-auto w-full max-w-[400px] h-[450px]">
            
            {/* Double dash stitch border */}
            <div className="absolute inset-2 border-2 border-dashed border-gold-400/40 rounded-2xl -rotate-3 translate-x-2 translate-y-2 pointer-events-none" />
            
            {/* Main high-quality image of Aari Work */}
            <div className="absolute inset-0 bg-royal-900 border border-gold-500/40 rounded-2xl overflow-hidden shadow-2xl rotate-2 transition-all hover:rotate-0 hover:scale-[1.01] duration-500">
              <img
                src="/src/assets/images/aari_work_blouse_1782364259507.jpg"
                alt="Intricate Royal Aari Work embroidery"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* Soft pink gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950/80 via-transparent to-transparent" />
              
              {/* Slogan pill in picture */}
              <div className="absolute bottom-4 left-4 right-4 bg-royal-950/95 border border-gold-500/30 p-3.5 rounded-xl">
                <p className="font-serif text-sm font-bold text-gold-600">Intricate Bridal Aari Work</p>
                <p className="font-sans text-[10px] text-gray-500 mt-1">Stitched custom for brides in Tamil Nadu starting at ₹1500</p>
              </div>
            </div>

            {/* Floating tailoring needle badge */}
            <div className="absolute -top-4 -left-4 bg-royal-900 border border-gold-400/30 p-2.5 rounded-xl shadow-lg flex items-center gap-2 rotate-[-6deg]">
              <div className="bg-gold-500 p-1.5 rounded text-black">
                <Scissors size={14} className="stroke-[2.5]" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-sans text-gray-500 uppercase tracking-wider">Perfect stitch</p>
                <p className="text-xs font-serif font-bold text-gold-600">by GEETHA D</p>
              </div>
            </div>

            {/* Floating secure UPI badge */}
            <div className="absolute -bottom-4 -right-4 bg-royal-900 border border-gold-400/30 p-2.5 rounded-xl shadow-lg flex items-center gap-2 rotate-[4deg]">
              <div className="bg-gold-500 p-1.5 rounded-full text-black">
                <ShieldCheck size={14} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-sans text-gray-500 uppercase tracking-wider">UPI Support</p>
                <p className="text-xs font-sans font-bold text-gold-600">9159460780</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

