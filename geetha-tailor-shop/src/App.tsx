import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import GalleryShowcase from "./components/GalleryShowcase";
import PriceList from "./components/PriceList";
import BillGenerator from "./components/BillGenerator";
import BookingForm from "./components/BookingForm";
import Testimonials from "./components/Testimonials";
import AdminPanel from "./components/AdminPanel";
import { Scissors, Phone, MapPin, Mail, Award, Clock, ArrowUp, Instagram, Heart, Sparkles, Check, AlertCircle } from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("home");
  
  // States passed from PriceList/Calculator to Booking / Invoice
  const [prefilledCategory, setPrefilledCategory] = useState("");
  const [prefilledPrice, setPrefilledPrice] = useState(0);
  const [prefilledStylePrefs, setPrefilledStylePrefs] = useState<any>(null);
  const [draftedInvoiceItems, setDraftedInvoiceItems] = useState<any[]>([]);
  const [draftedCustomer, setDraftedCustomer] = useState<{ name: string; phone: string } | null>(null);

  // Smooth scroll back to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentView]);

  // Global navigation listener
  useEffect(() => {
    const handleNavigation = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setCurrentView(customEvent.detail);
      }
    };
    window.addEventListener("navigateTo", handleNavigation);
    return () => window.removeEventListener("navigateTo", handleNavigation);
  }, []);

  const handleBookWithEstimate = (category: string, price: number, stylePrefs: any) => {
    setPrefilledCategory(category);
    setPrefilledPrice(price);
    setPrefilledStylePrefs(stylePrefs);
    setCurrentView("booking");
  };

  const handleDraftInvoice = (items: any[]) => {
    setDraftedInvoiceItems(items);
    setCurrentView("billing");
  };

  const handleBookingSuccess = (newBooking: any) => {
    // Automatically map booking into drafted invoice item
    const invoiceItem = {
      name: `${newBooking.category} Stitching (Ref: ${newBooking.id})`,
      basePrice: newBooking.billAmount,
      quantity: 1,
      neckStyle: newBooking.stylePreferences?.neckStyle,
      neckPrice: 0,
      sleeveStyle: newBooking.stylePreferences?.handStyle,
      sleevePrice: 0,
      addons: [],
      total: newBooking.billAmount
    };
    setDraftedInvoiceItems([invoiceItem]);
    setDraftedCustomer({
      name: newBooking.customerName,
      phone: newBooking.phone
    });
    // Stay on booking success page, but user can click to go to billing
  };

  return (
    <div className="min-h-screen bg-[#050e1d] text-white flex flex-col justify-between font-sans selection:bg-gold-500 selection:text-royal-950">
      
      {/* Royal Header Navigation */}
      <Header currentView={currentView} onNavClick={setCurrentView} />

      {/* Main Content Router */}
      <main className="flex-grow">
        {currentView === "home" && (
          <div className="space-y-0">
            {/* Hero Section */}
            <Hero onNavClick={setCurrentView} />

            {/* Premium Slogans & Features grid */}
            <section className="bg-[#0a1830] py-16 border-b border-gold-600/20 px-4 md:px-8">
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-1.5 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-xs text-gold-300 font-sans tracking-widest uppercase">
                    <Award size={13} className="text-gold-400" />
                    <span>Our Brand Standards</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
                    The Geetha Tailor Shop <span className="text-gold-300">Experience</span>
                  </h2>
                  <p className="font-sans text-xs md:text-sm text-gray-400 max-w-2xl mx-auto">
                    We combine old-world tailoring techniques with modern styling to ensure that your custom apparel is comfortable, strong, and highly sophisticated.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-[#050e1d]/60 border border-gold-600/25 p-6 rounded-2xl space-y-4 text-center group hover:border-gold-500/60 transition-all duration-300">
                    <div className="w-12 h-12 bg-gold-500/10 border border-gold-400 rounded-xl flex items-center justify-center text-gold-300 mx-auto group-hover:scale-105 transition-transform">
                      <Scissors size={20} className="stroke-[2]" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white">Customized Precision Fit</h3>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      Every garment is tailored directly to your custom specifications. Whether you submit measurements online or trial at Koyampalli, we guarantee a flawless drape.
                    </p>
                  </div>

                  <div className="bg-[#050e1d]/60 border border-gold-600/25 p-6 rounded-2xl space-y-4 text-center group hover:border-gold-500/60 transition-all duration-300">
                    <div className="w-12 h-12 bg-gold-500/10 border border-gold-400 rounded-xl flex items-center justify-center text-gold-300 mx-auto group-hover:scale-105 transition-transform">
                      <Sparkles size={20} className="stroke-[2]" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white">Bespoke Aari & Embroidery</h3>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      Our signature bridal zardozi and handcrafted beads Aari embroidery work transform simple blouses and salwars into high-fashion masterpieces.
                    </p>
                  </div>

                  <div className="bg-[#050e1d]/60 border border-gold-600/25 p-6 rounded-2xl space-y-4 text-center group hover:border-gold-500/60 transition-all duration-300">
                    <div className="w-12 h-12 bg-gold-500/10 border border-gold-400 rounded-xl flex items-center justify-center text-gold-300 mx-auto group-hover:scale-105 transition-transform">
                      <Clock size={20} className="stroke-[2]" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white">Punctual & Automated Tracking</h3>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      No more missed delivery dates! We offer automated instant booking logs and status update emails, sending you alerts the moment your dress is finished.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Pricing Summary Banner */}
            <section className="bg-gradient-to-br from-royal-950 via-[#0a1830] to-royal-950 py-16 px-4 md:px-8 border-b border-gold-600/15">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="space-y-6">
                  <h3 className="font-serif text-3xl md:text-4xl font-bold">
                    Fair, Affordable & <span className="text-gold-300">Honest Pricing</span>
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-gray-300 leading-relaxed">
                    At Geetha Tailor Shop, we maintain premium standards without overpriced bills. We publish our base rates transparently so you always know what you pay.
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-xs font-sans text-gray-300">
                    <div className="bg-[#050e1d]/70 border border-gold-600/10 p-3 rounded-lg flex justify-between items-center">
                      <span>Sudi / Churidar Set</span>
                      <strong className="text-gold-300">₹500</strong>
                    </div>
                    <div className="bg-[#050e1d]/70 border border-gold-600/10 p-3 rounded-lg flex justify-between items-center">
                      <span>Normal Saree Blouse</span>
                      <strong className="text-gold-300">₹150</strong>
                    </div>
                    <div className="bg-[#050e1d]/70 border border-gold-600/10 p-3 rounded-lg flex justify-between items-center">
                      <span>Premium Lining Blouse</span>
                      <strong className="text-gold-300">₹250</strong>
                    </div>
                    <div className="bg-[#050e1d]/70 border border-gold-600/10 p-3 rounded-lg flex justify-between items-center">
                      <span>Embroidered Blouse</span>
                      <strong className="text-gold-300">₹800</strong>
                    </div>
                    <div className="bg-[#050e1d]/70 border border-gold-600/10 p-3 rounded-lg flex justify-between items-center">
                      <span>Durable School Uniform</span>
                      <strong className="text-gold-300">₹600</strong>
                    </div>
                    <div className="bg-[#050e1d]/70 border border-gold-600/10 p-3 rounded-lg flex justify-between items-center">
                      <span>Ladies Coat / Blazer</span>
                      <strong className="text-gold-300">₹1200</strong>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setCurrentView("pricing")}
                      className="bg-gold-500 hover:bg-gold-400 text-royal-950 px-6 py-2.5 rounded-lg text-xs tracking-wider uppercase font-sans font-bold shadow-md shadow-gold-500/10"
                    >
                      Calculate Detailed Estimate
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="border-4 border-gold-500/30 rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src="/src/assets/images/sudi_churidar_1782364241529.jpg"
                      alt="Bespoke Sudi Custom Stitching"
                      className="w-full h-[320px] object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 bg-royal-950/90 backdrop-blur border border-gold-500/20 p-3 rounded-lg text-xs">
                      <p className="font-serif font-bold text-gold-300">Geetha Salwar Churidar Suits</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Stitched with beautiful neckline borders and perfect side splits at ₹500.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Embedded Testimonials Slider Summary */}
            <Testimonials />

            {/* Seamless Client Inquiries Contact Block */}
            <section className="bg-[#050e1d] py-16 px-4 md:px-8 border-t border-gold-600/15">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-1 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-xs text-gold-300 font-sans tracking-widest uppercase">
                    <Phone size={12} className="text-gold-400" />
                    <span>Inquiry Desk</span>
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
                    Visit Our Boutique or <span className="text-gold-300">Call Us Directly</span>
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed">
                    Have unique size demands or specific embroidery drawings? Drop us a line or visit our boutique in Karur. GEETHA D will handle your stitching order with master boutique craftsmanship.
                  </p>

                  <div className="space-y-4 font-sans text-xs">
                    <div className="flex items-start gap-3">
                      <div className="bg-gold-500/10 p-2.5 rounded-lg text-gold-400 border border-gold-600/20">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-white text-sm">Boutique Address</h4>
                        <p className="text-gray-400 mt-1">2/8 East Kudi Street, Koyampalli, Karur-639114, Tamil Nadu</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="bg-gold-500/10 p-2.5 rounded-lg text-gold-400 border border-gold-600/20">
                        <Phone size={16} />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-white text-sm">Phone Line / Payments UPI</h4>
                        <p className="text-gray-400 mt-1">+91 91594 60780 (Calling & WhatsApp support)</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="bg-gold-500/10 p-2.5 rounded-lg text-gold-400 border border-gold-600/20">
                        <Mail size={16} />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-white text-sm">Email Inbox</h4>
                        <p className="text-gray-400 mt-1">kaviya.d2004@gmail.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0a1830] border border-gold-500/30 p-6 md:p-8 rounded-2xl shadow-xl space-y-4 text-xs font-sans">
                  <h4 className="font-serif text-xl font-bold text-white flex items-center gap-1">
                    <Sparkles size={16} className="text-gold-400 animate-pulse" />
                    <span>Send Quick Inquiry</span>
                  </h4>
                  <p className="text-gray-400">
                    We will automatically draft an offline response and log your interest. GEETHA D will call you back!
                  </p>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1">Your Name</label>
                        <input type="text" className="w-full bg-royal-950 text-white border border-gold-600/20 p-2.5 rounded text-xs outline-none focus:border-gold-400" placeholder="e.g. Vaidehi" />
                      </div>
                      <div>
                        <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1">Phone Number</label>
                        <input type="text" className="w-full bg-royal-950 text-white border border-gold-600/20 p-2.5 rounded text-xs outline-none focus:border-gold-400" placeholder="e.g. 9159460780" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1">Stitching category description / custom specifications</label>
                      <textarea rows={3} className="w-full bg-royal-950 text-white border border-gold-600/20 p-2.5 rounded text-xs outline-none focus:border-gold-400" placeholder="e.g., I want an Aari Work blouse stitched for my reception fabric on next Sunday..." />
                    </div>
                    <button
                      type="button"
                      onClick={() => alert("Thank you! Your inquiry has been registered. GEETHA D will reach out to you within 24 hours at 9159460780.")}
                      className="w-full bg-gold-500 hover:bg-gold-400 text-royal-950 font-bold uppercase tracking-widest py-3 rounded-lg transition-all"
                    >
                      Send Royal Inquiry
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentView === "gallery" && (
          <GalleryShowcase onSelectCategory={(category) => {
            setPrefilledCategory(category);
            setCurrentView("booking");
          }} />
        )}

        {currentView === "pricing" && (
          <PriceList 
            onBookWithEstimate={handleBookWithEstimate}
            onDraftInvoice={handleDraftInvoice}
          />
        )}

        {currentView === "billing" && (
          <BillGenerator draftedItems={draftedInvoiceItems} prefilledCustomer={draftedCustomer} />
        )}

        {currentView === "booking" && (
          <BookingForm 
            onBookingSuccess={handleBookingSuccess}
            prefilledCategory={prefilledCategory}
            prefilledPrice={prefilledPrice}
            prefilledStylePrefs={prefilledStylePrefs}
          />
        )}

        {currentView === "reviews" && (
          <Testimonials />
        )}

        {currentView === "admin" && (
          <AdminPanel />
        )}
      </main>

      {/* Royal Footer */}
      <footer className="bg-royal-950 text-white border-t border-gold-600/20 font-sans">
        
        {/* Main Columns */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gold-500 p-2 rounded text-royal-950">
                <Scissors size={16} />
              </div>
              <h4 className="font-serif text-xl font-bold tracking-wider text-gold-300">GEETHA TAILOR SHOP</h4>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              "Geetha Tailor Shop - Stitching with Perfection."<br />
              High-end women's bespoke boutique tailoring and bridal design masterpiece creators in Karur, TN.
            </p>
            <div className="flex gap-3 text-gold-400">
              <a href="tel:9159460780" className="hover:text-gold-300 transition-colors">
                <Phone size={14} />
              </a>
              <span className="text-gray-700">|</span>
              <a href="mailto:kaviya.d2004@gmail.com" className="hover:text-gold-300 transition-colors">
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 text-xs font-sans">
            <h5 className="font-serif text-gold-300 font-bold uppercase tracking-wider text-sm">Services Catalogue</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => setCurrentView("pricing")} className="hover:text-gold-400 transition-colors">Sudi (Churidar Sets) stitching</button>
              </li>
              <li>
                <button onClick={() => setCurrentView("pricing")} className="hover:text-gold-400 transition-colors">Bridal Aari Work Blouses</button>
              </li>
              <li>
                <button onClick={() => setCurrentView("pricing")} className="hover:text-gold-400 transition-colors">Cotton & Silk Lining Blouses</button>
              </li>
              <li>
                <button onClick={() => setCurrentView("pricing")} className="hover:text-gold-400 transition-colors">School Uniform Stitching</button>
              </li>
              <li>
                <button onClick={() => setCurrentView("pricing")} className="hover:text-gold-400 transition-colors">Ladies Coats & Blazers</button>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-4 text-xs font-sans text-gray-400">
            <h5 className="font-serif text-gold-300 font-bold uppercase tracking-wider text-sm">Boutique Timings</h5>
            <div className="space-y-2">
              <p>Monday - Saturday:<br /><strong className="text-white">09:00 AM - 08:00 PM</strong></p>
              <p>Sunday:<br /><strong className="text-white">Bridal consultations by booking</strong></p>
            </div>
            <div className="inline-flex items-center gap-1 text-[10px] bg-gold-950 border border-gold-600/20 text-gold-300 px-2 py-0.5 rounded">
              <Clock size={10} />
              <span>Same-day adjustments</span>
            </div>
          </div>

          {/* Location details */}
          <div className="space-y-4 text-xs font-sans text-gray-400">
            <h5 className="font-serif text-gold-300 font-bold uppercase tracking-wider text-sm">Our Physical Store</h5>
            <div className="space-y-2 leading-relaxed">
              <p className="flex items-start gap-1.5">
                <MapPin size={14} className="text-gold-400 shrink-0 mt-0.5" />
                <span>
                  2/8 East Kudi Street,<br />
                  Koyampalli, Karur-639114,<br />
                  Tamil Nadu, India
                </span>
              </p>
              <p className="text-[10px] text-gold-500 italic">Located next to the central temple complex, easy parking access.</p>
            </div>
          </div>

        </div>

        {/* Deep Bottom copy and credit lines */}
        <div className="bg-royal-950 border-t border-gold-600/10 py-6 px-4 md:px-8 text-center text-[11px] text-gray-500 font-sans">
          <p>© {new Date().getFullYear()} Geetha Tailor Shop Boutique. All Rights Reserved. Master Tailoring by GEETHA D.</p>
          <div className="flex justify-center gap-4 mt-2 text-gray-600">
            <button onClick={() => setCurrentView("admin")} className="hover:text-gold-500/80 transition-colors">Boutique Administration Log</button>
            <span>•</span>
            <button onClick={() => setCurrentView("pricing")} className="hover:text-gold-500/80 transition-colors">Quote Estimates</button>
          </div>
        </div>

      </footer>

    </div>
  );
}
