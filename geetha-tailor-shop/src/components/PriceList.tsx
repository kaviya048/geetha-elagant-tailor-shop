import React, { useState } from "react";
import { Calculator, Sparkles, Plus, Check, HelpCircle, AlertCircle, ShoppingBag, ArrowRight } from "lucide-react";

interface PriceListProps {
  onBookWithEstimate: (category: string, estimatedPrice: number, stylePrefs: any) => void;
  onDraftInvoice: (items: any[]) => void;
}

interface PriceItem {
  name: string;
  category: string;
  price: number;
  timeToStitch: string;
  description: string;
}

export default function PriceList({ onBookWithEstimate, onDraftInvoice }: PriceListProps) {
  const priceItems: PriceItem[] = [
    { name: "Normal Blouse", category: "Blouse", price: 150, timeToStitch: "1-2 Days", description: "Standard plain designer stitching with front hook opening and elegant darts fitting." },
    { name: "Lining Blouse", category: "Blouse", price: 250, timeToStitch: "2 Days", description: "Perfect-fit saree blouse styled with high-grade matching lining and double-lock stitches." },
    { name: "Sudi (Churidar) Set", category: "Churidar", price: 500, timeToStitch: "3 Days", description: "Complete custom churidar set: kameez top + bottom pants with pristine neck cuts." },
    { name: "Embroidered Blouse", category: "Blouse Premium", price: 800, timeToStitch: "4 Days", description: "Boutique-finished blouse featuring custom machine floral embroidery along neckline & sleeves." },
    { name: "School Uniform Set", category: "Uniform", price: 600, timeToStitch: "3 Days", description: "Double-stitched school uniform set (pleated skirt, shirt, coat/apron) designed for high durability." },
    { name: "Bespoke Tailored Coat", category: "Coat Premium", price: 1200, timeToStitch: "5-6 Days", description: "Sophisticated double-breasted ladies coat/blazer with custom lining and shoulder padding." },
    { name: "Umbrella/Long Skirt", category: "Skirt", price: 400, timeToStitch: "2-3 Days", description: "Flared flowing umbrella style skirt with side zipper, customized waist bands, and perfect hems." },
    { name: "Bridal Aari Work Blouse", category: "Blouse Premium", price: 1500, timeToStitch: "7-10 Days", description: "Exquisite bridal masterwork with intensive gold zardozi hand-embroidery, stone work, and custom backend patterns." },
  ];

  const neckStyles = [
    { name: "Standard Neck (U / Round)", price: 0 },
    { name: "Elegant Sweetheart Neck", price: 80 },
    { name: "Royal Boat Neck", price: 100 },
    { name: "Designer Pot Neck with Dori (Tassels)", price: 180 },
    { name: "Sophisticated High Collar", price: 150 },
    { name: "Intricate Keyhole / Scallop Neck", price: 120 },
  ];

  const sleeveStyles = [
    { name: "Standard Normal Sleeves", price: 0 },
    { name: "Traditional Puff Sleeves", price: 120 },
    { name: "Royal Elbow Length with Piping", price: 90 },
    { name: "Designer Bell / Umbrella Sleeves", price: 150 },
    { name: "Sleek Cap Sleeves with Scallops", price: 100 },
    { name: "Trendy 3/4 Sleeves with Border Stitch", price: 70 },
  ];

  const optionalAddons = [
    { id: "lining", name: "Premium Soft Lining Material", price: 120, defaultSelected: false },
    { id: "padding", name: "Princess Cut Foam Padding", price: 150, defaultSelected: false },
    { id: "piping", name: "Contrast Thread Piping / Border", price: 60, defaultSelected: false },
    { id: "aari_touch", name: "Subtle Hand Aari Touchups (Neck outline)", price: 400, defaultSelected: false },
  ];

  // Calculator State
  const [selectedApparel, setSelectedApparel] = useState<PriceItem>(priceItems[0]);
  const [selectedNeck, setSelectedNeck] = useState(neckStyles[0]);
  const [selectedSleeve, setSelectedSleeve] = useState(sleeveStyles[0]);
  const [addons, setAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  // Calculations
  const basePrice = selectedApparel.price;
  const neckPrice = selectedNeck.price;
  const sleevePrice = selectedSleeve.price;
  const addonsPrice = addons.reduce((sum, currentId) => {
    const matched = optionalAddons.find((a) => a.id === currentId);
    return sum + (matched ? matched.price : 0);
  }, 0);

  const singleItemTotal = basePrice + neckPrice + sleevePrice + addonsPrice;
  const finalCalculatedTotal = singleItemTotal * quantity;

  const handleBookNow = () => {
    const stylePrefs = {
      neckStyle: selectedNeck.name,
      handStyle: selectedSleeve.name,
      linings: addons.includes("lining") || selectedApparel.name.includes("Lining"),
      aariWork: addons.includes("aari_touch") || selectedApparel.name.includes("Aari"),
      specialInstructions: `Calculated from price guide. Add-ons selected: ${addons.map(a => optionalAddons.find(o => o.id === a)?.name).join(", ") || "None"}`
    };
    onBookWithEstimate(selectedApparel.name, finalCalculatedTotal, stylePrefs);
  };

  const handleSendToInvoice = () => {
    const items = [
      {
        name: selectedApparel.name,
        basePrice: selectedApparel.price,
        quantity: quantity,
        neckStyle: selectedNeck.name,
        neckPrice: selectedNeck.price,
        sleeveStyle: selectedSleeve.name,
        sleevePrice: selectedSleeve.price,
        addons: addons.map(a => {
          const add = optionalAddons.find(o => o.id === a);
          return { name: add?.name, price: add?.price };
        }),
        total: finalCalculatedTotal
      }
    ];
    onDraftInvoice(items);
  };

  return (
    <div className="bg-[#0a1830] text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-xs text-gold-300 font-sans tracking-widest uppercase">
            <Calculator size={13} className="text-gold-400" />
            <span>Interactive Estimator</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
            Our Transparent <span className="text-gold-300">Royal Pricing</span> Guide
          </h2>
          <p className="font-sans text-sm text-gray-400 max-w-2xl mx-auto">
            Choose your preferred stitching services. We charge exact honest prices for master-tailoring your outfits with pristine quality, premium thread locks, and hand-finished piping.
          </p>
        </div>

        {/* Content Split: 2-column Pricing Cards & Custom Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Standard Price Catalog List */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-gold-200 border-b border-gold-600/20 pb-2">
              Stitching Base Prices
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {priceItems.map((item) => (
                <div 
                  key={item.name}
                  onClick={() => {
                    setSelectedApparel(item);
                    // Reset add-ons when switching items
                    setAddons([]);
                  }}
                  className={`bg-royal-900/60 border rounded-xl p-4 cursor-pointer transition-all hover:translate-y-[-2px] ${
                    selectedApparel.name === item.name 
                      ? "border-gold-400 bg-gold-950/20 shadow-lg shadow-gold-500/5" 
                      : "border-gold-600/20 hover:border-gold-500/40"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-serif text-lg font-bold text-white group-hover:text-gold-300">
                      {item.name}
                    </span>
                    <span className="bg-gold-500/10 border border-gold-400 text-gold-300 text-sm font-sans font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center mt-3 text-[10px] font-sans text-gold-300 uppercase tracking-widest border-t border-gold-600/10 pt-2">
                    <span>{item.category}</span>
                    <span>Stitch Time: {item.timeToStitch}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hand & Neck Design varieties */}
            <div className="bg-gradient-to-r from-gold-950/40 to-royal-950 border border-gold-600/20 p-5 rounded-2xl space-y-4">
              <h4 className="font-serif text-lg font-bold text-gold-300 flex items-center gap-2">
                <Sparkles size={16} className="text-gold-400" />
                <span>Neckline & Sleeve Catalog Varieties</span>
              </h4>
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                Geetha Tailor Shop is famous in Karur for custom necklines like **Keyhole, Sweetheart, Boat Neck, Halter, Pot neck with heavy golden beads tassels (dori)** and sleeve varieties like **Puff hand, Bell sleeves, Umbrella flaring, and Elbow zardozi pipes**. Ask Geetha during your consult or design custom features below!
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pt-1 text-[11px] font-sans text-gray-300">
                <div className="flex items-center gap-1.5 bg-royal-900/50 p-2 rounded-lg border border-gold-600/10">
                  <span className="text-gold-400">●</span> Pot Neck with Dori
                </div>
                <div className="flex items-center gap-1.5 bg-royal-900/50 p-2 rounded-lg border border-gold-600/10">
                  <span className="text-gold-400">●</span> Puff Hand Sleeve
                </div>
                <div className="flex items-center gap-1.5 bg-royal-900/50 p-2 rounded-lg border border-gold-600/10">
                  <span className="text-gold-400">●</span> Elegant Sweetheart
                </div>
                <div className="flex items-center gap-1.5 bg-royal-900/50 p-2 rounded-lg border border-gold-600/10">
                  <span className="text-gold-400">●</span> Scalloped Borders
                </div>
                <div className="flex items-center gap-1.5 bg-royal-900/50 p-2 rounded-lg border border-gold-600/10">
                  <span className="text-gold-400">●</span> Royal Boat Neck
                </div>
                <div className="flex items-center gap-1.5 bg-royal-900/50 p-2 rounded-lg border border-gold-600/10">
                  <span className="text-gold-400">●</span> Flared Umbrella Hand
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Interactive Cost Calculator Widget */}
          <div className="lg:col-span-5 bg-royal-900/80 border border-gold-500/30 p-6 rounded-2xl shadow-xl space-y-6 relative">
            <div className="absolute top-4 right-4 bg-gold-400 text-royal-950 font-sans font-extrabold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
              Live Calc
            </div>
            
            <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2 border-b border-gold-600/20 pb-3">
              <Calculator className="text-gold-400" size={20} />
              <span>Royal Quote Calculator</span>
            </h3>

            {/* Step 1: Selected Base Outfit */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider font-sans text-gray-400 font-medium">
                1. Selected Apparel Base
              </label>
              <div className="bg-royal-950 p-3 rounded-lg border border-gold-600/20 flex justify-between items-center">
                <div>
                  <p className="font-serif font-bold text-white">{selectedApparel.name}</p>
                  <p className="text-[10px] text-gray-400">Base Stitch Charge</p>
                </div>
                <span className="font-sans font-bold text-gold-300">₹{selectedApparel.price}</span>
              </div>
            </div>

            {/* Step 2: Neck Style Selection */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider font-sans text-gray-400 font-medium">
                2. Select Neckline Styling
              </label>
              <select
                value={selectedNeck.name}
                onChange={(e) => {
                  const matched = neckStyles.find((n) => n.name === e.target.value);
                  if (matched) setSelectedNeck(matched);
                }}
                className="w-full bg-royal-950 text-white text-sm border border-gold-600/30 rounded-lg p-2.5 outline-none focus:border-gold-400"
              >
                {neckStyles.map((style) => (
                  <option key={style.name} value={style.name}>
                    {style.name} {style.price > 0 ? `(+₹${style.price})` : "(Included)"}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 3: Sleeve Style Selection */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider font-sans text-gray-400 font-medium">
                3. Select Sleeve/Hand Styling
              </label>
              <select
                value={selectedSleeve.name}
                onChange={(e) => {
                  const matched = sleeveStyles.find((s) => s.name === e.target.value);
                  if (matched) setSelectedSleeve(matched);
                }}
                className="w-full bg-royal-950 text-white text-sm border border-gold-600/30 rounded-lg p-2.5 outline-none focus:border-gold-400"
              >
                {sleeveStyles.map((style) => (
                  <option key={style.name} value={style.name}>
                    {style.name} {style.price > 0 ? `(+₹${style.price})` : "(Included)"}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 4: Optional Add-ons Checkboxes */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider font-sans text-gray-400 font-medium">
                4. Handcrafted Addons & Materials
              </label>
              <div className="space-y-2">
                {optionalAddons.map((addon) => (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex justify-between items-center p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                      addons.includes(addon.id)
                        ? "bg-gold-500/10 border-gold-500 text-white"
                        : "bg-royal-950/60 border-gold-600/10 text-gray-300 hover:border-gold-600/30"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                        addons.includes(addon.id) ? "bg-gold-500 border-gold-400 text-royal-950" : "border-gray-500"
                      }`}>
                        {addons.includes(addon.id) && <Check size={10} className="stroke-[3]" />}
                      </div>
                      <span>{addon.name}</span>
                    </div>
                    <span className="font-sans font-bold text-gold-300">+₹{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 5: Quantity Selection */}
            <div className="flex items-center justify-between border-t border-gold-600/20 pt-4">
              <span className="text-xs uppercase tracking-wider font-sans text-gray-400 font-medium">
                Quantity Count
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-royal-950 hover:bg-gold-500/10 border border-gold-600/30 text-white w-8 h-8 rounded-full font-bold transition-all"
                >
                  -
                </button>
                <span className="font-serif font-bold text-lg w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-royal-950 hover:bg-gold-500/10 border border-gold-600/30 text-white w-8 h-8 rounded-full font-bold transition-all"
                >
                  +
                </button>
              </div>
            </div>

            {/* Interactive Estimated Price display */}
            <div className="bg-gold-500/10 border border-gold-400/40 p-4 rounded-xl space-y-2 text-center">
              <p className="text-xs font-sans uppercase tracking-widest text-gold-200">
                Estimated Stitching Total
              </p>
              <p className="font-serif text-3xl md:text-4xl font-black text-gold-400">
                ₹{finalCalculatedTotal}
              </p>
              <p className="text-[10px] text-gray-400 font-sans">
                ({quantity} set x ₹{singleItemTotal} stitch + styling details)
              </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleBookNow}
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-royal-950 font-sans font-bold text-xs uppercase tracking-wider py-3 rounded-lg border border-gold-300/40 transition-transform active:scale-95 shadow-md shadow-gold-500/10"
              >
                Book Fitting
              </button>
              <button
                onClick={handleSendToInvoice}
                className="border border-gold-500/50 hover:bg-gold-500/10 text-gold-200 font-sans font-semibold text-xs uppercase tracking-wider py-3 rounded-lg transition-colors flex items-center justify-center gap-1"
              >
                <span>Draft Invoice</span>
                <ArrowRight size={13} className="text-gold-400" />
              </button>
            </div>

            <div className="flex items-start gap-1.5 text-[10px] text-gray-400 font-sans bg-royal-950/40 p-2 rounded border border-gold-600/5">
              <AlertCircle size={12} className="text-gold-400 shrink-0 mt-0.5" />
              <span>Prices listed cover tailoring craftsmanship. High-end fabrics are supplied by the client or can be requested separately during trial fittings.</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
