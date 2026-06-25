import React, { useState, useEffect } from "react";
import { Sparkles, Scissors, Eye, Filter, Heart, Tag, AlertCircle } from "lucide-react";
import { GalleryItem } from "../types";

interface GalleryShowcaseProps {
  onSelectCategory: (category: string) => void;
}

export default function GalleryShowcase({ onSelectCategory }: GalleryShowcaseProps) {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await fetch("/api/gallery");
      if (response.ok) {
        const data = await response.json();
        setGallery(data);
      }
    } catch (err) {
      console.error("Failed to load gallery from full-stack server.", err);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "All",
    "Sudi",
    "Normal Blouse",
    "Lining Blouse",
    "Aari Work Blouse",
    "Embroidered Blouse",
    "School Uniform",
    "Coat",
    "Skirt",
    "Neck/Hand Designs"
  ];

  const filteredItems = selectedFilter === "All"
    ? gallery
    : gallery.filter((item) => item.category === selectedFilter);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-[#050e1d] text-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-xs text-gold-300 font-sans tracking-widest uppercase">
            <Sparkles size={13} className="text-gold-400" />
            <span>Masterpieces Showcase</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
            Our Custom <span className="text-gold-300">Design Gallery</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-400 max-w-2xl mx-auto">
            Browse through our luxury stitched collections for girls and ladies. From heavy hand-embroidered bridal wear to high-durability school uniforms, GEETHA D stitches every outfit with care.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 border-b border-gold-600/10 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedFilter(category)}
              className={`px-4 py-2 rounded-lg text-xs tracking-wider uppercase font-sans font-semibold transition-all ${
                selectedFilter === category
                  ? "bg-gold-500 text-royal-950 shadow-md shadow-gold-500/10 border border-gold-400"
                  : "bg-royal-900/40 hover:bg-gold-500/10 text-gray-400 hover:text-gold-300 border border-gold-600/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="py-20 text-center text-gold-300 animate-pulse font-sans">
            Loading masterpiece stitching designs...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-20 text-center text-gray-400 italic">
            No designs added in this category yet. Select another tab!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-[#0a1830]/80 border border-gold-600/20 rounded-2xl overflow-hidden shadow-xl transition-all hover:translate-y-[-4px] hover:border-gold-500/60 duration-300"
              >
                {/* Image Canvas with Gold Frame Borders */}
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform group-hover:scale-105 duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle decorative gold inner lining */}
                  <div className="absolute inset-3 border border-white/10 rounded-lg pointer-events-none group-hover:border-gold-500/40 transition-colors" />
                  
                  {/* Category Pill tag */}
                  <span className="absolute top-4 left-4 bg-royal-950/90 text-gold-400 border border-gold-500/40 text-[9px] uppercase tracking-widest font-sans font-bold px-2.5 py-1 rounded-md shadow-md">
                    {item.category}
                  </span>

                  {/* Favorite heart */}
                  <button
                    onClick={(e) => toggleFavorite(item.id, e)}
                    className="absolute top-4 right-4 bg-royal-950/80 p-2 rounded-full border border-gold-600/20 text-gray-400 hover:text-red-500 transition-colors hover:scale-105"
                  >
                    <Heart 
                      size={14} 
                      className={favorites.includes(item.id) ? "fill-red-500 text-red-500" : ""} 
                    />
                  </button>

                  {/* Pricing on Image */}
                  <div className="absolute bottom-4 right-4 bg-gold-500 text-royal-950 font-sans font-extrabold text-xs px-3 py-1 rounded-lg border border-gold-300/30 shadow-lg">
                    Stitch: ₹{item.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed min-h-[36px]">
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="flex items-center gap-1 bg-royal-950 text-gray-400 text-[10px] font-sans px-2 py-0.5 rounded border border-gold-600/10">
                        <Tag size={8} className="text-gold-500" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-gold-600/10 text-xs font-sans">
                    <button
                      onClick={() => onSelectCategory(item.category)}
                      className="text-gold-300 hover:text-gold-200 font-bold transition-all flex items-center gap-1 group/btn"
                    >
                      <Scissors size={12} className="text-gold-400" />
                      <span>Book Stitch Fit</span>
                    </button>
                    <span className="text-[10px] text-gray-500">Stitch Ref: {item.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom inquiry note banner */}
        <div className="bg-gradient-to-r from-gold-950/40 via-royal-950 to-gold-950/40 border border-gold-600/20 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="space-y-1.5 font-sans">
            <h4 className="font-serif text-lg font-bold text-gold-300 flex items-center gap-1.5 justify-center md:justify-start">
              <AlertCircle size={16} className="text-gold-400" />
              <span>Have a Custom Neck or Hand Pattern in Mind?</span>
            </h4>
            <p className="text-xs text-gray-300">
              We specialize in recreating stitching patterns from screenshots or photos. Share your design picture with Geetha at **9159460780** on WhatsApp or during fitting consultation!
            </p>
          </div>
          <button
            onClick={() => onSelectCategory("Sudi")}
            className="bg-gold-500 hover:bg-gold-400 text-royal-950 font-sans font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg border border-gold-300/40 whitespace-nowrap transition-transform active:scale-95 shadow shadow-gold-500/10"
          >
            Schedule Consult
          </button>
        </div>

      </div>
    </div>
  );
}
