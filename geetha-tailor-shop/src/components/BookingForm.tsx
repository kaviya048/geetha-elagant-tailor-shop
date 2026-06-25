import React, { useState, useEffect } from "react";
import { Scissors, Calendar, Clock, Sparkles, CheckCircle, ChevronRight, ChevronLeft, ShieldCheck, MessageSquare, ExternalLink } from "lucide-react";

interface BookingFormProps {
  onBookingSuccess: (newBooking: any) => void;
  prefilledCategory?: string;
  prefilledPrice?: number;
  prefilledStylePrefs?: any;
}

export default function BookingForm({ 
  onBookingSuccess, 
  prefilledCategory, 
  prefilledPrice, 
  prefilledStylePrefs 
}: BookingFormProps) {
  
  // Multi-step state: 1 = Category & Date, 2 = Measurements, 3 = Design & Confirmation
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [bookedDetails, setBookedDetails] = useState<any | null>(null);

  // Form Fields
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Sudi");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("10:30 AM - 12:00 PM");

  // Measurements
  const [measurementType, setMeasurementType] = useState<"custom" | "standard" | "boutique">("boutique");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [hip, setHip] = useState("");
  const [length, setLength] = useState("");
  const [shoulder, setShoulder] = useState("");
  const [sleeve, setSleeve] = useState("");
  const [neckFront, setNeckFront] = useState("");
  const [neckBack, setNeckBack] = useState("");
  const [customNote, setCustomNote] = useState("");

  // Styling
  const [neckStyle, setNeckStyle] = useState("Standard U-Neck");
  const [handStyle, setHandStyle] = useState("Standard Normal Sleeves");
  const [linings, setLinings] = useState(false);
  const [embroidery, setEmbroidery] = useState(false);
  const [aariWork, setAariWork] = useState(false);
  const [specialInstructions, setSpecialInstructions] = useState("");

  // Load Prefills if coming from Calculator
  useEffect(() => {
    if (prefilledCategory) {
      setCategory(prefilledCategory.includes("Sudi") ? "Sudi" : prefilledCategory);
    }
    if (prefilledStylePrefs) {
      if (prefilledStylePrefs.neckStyle) setNeckStyle(prefilledStylePrefs.neckStyle);
      if (prefilledStylePrefs.handStyle) setHandStyle(prefilledStylePrefs.handStyle);
      if (prefilledStylePrefs.linings !== undefined) setLinings(prefilledStylePrefs.linings);
      if (prefilledStylePrefs.aariWork !== undefined) setAariWork(prefilledStylePrefs.aariWork);
      if (prefilledStylePrefs.specialInstructions) setSpecialInstructions(prefilledStylePrefs.specialInstructions);
    }
  }, [prefilledCategory, prefilledStylePrefs]);

  const handleWhatsAppBooking = () => {
    const baseMsg = `Hello Geetha Tailor Shop!\n\nI would like to book a custom stitching appointment:\n\n` +
      `👤 *Customer Name:* ${customerName || "____________"}\n` +
      `📞 *Phone:* ${phone || "____________"}\n` +
      `👗 *Category:* ${category}\n` +
      `📅 *Preferred Date:* ${date || "____________"}\n` +
      `⏰ *Time Slot:* ${timeSlot}\n\n` +
      `📏 *Measurements:* ${
        measurementType === "boutique" 
          ? "Will take trial measurements physically in the boutique" 
          : measurementType === "standard" 
            ? "Standard Medium template" 
            : `Chest: ${chest || "-"}, Waist: ${waist || "-"}, Hip: ${hip || "-"}, Length: ${length || "-"}, Shoulder: ${shoulder || "-"}, Sleeve: ${sleeve || "-"}, Neck Front/Back: ${neckFront || "-"}/${neckBack || "-"}`
      }\n\n` +
      `✨ *Styling:* Neck Style: ${neckStyle}, Sleeve Style: ${handStyle}\n` +
      `🧵 *Addons:* ${linings ? "Lining (+₹100) " : ""}${embroidery ? "Embroidery (+₹500) " : ""}${aariWork ? "Aari Work (+₹1000) " : ""}\n` +
      `📝 *Instructions:* ${specialInstructions || "None"}\n\n` +
      `Thank you! Looking forward to my royal fit!`;

    const encodedMsg = encodeURIComponent(baseMsg);
    window.open(`https://wa.me/919159460780?text=${encodedMsg}`, "_blank");
  };

  const timeSlots = [
    "09:30 AM - 11:00 AM",
    "11:00 AM - 12:30 PM",
    "01:30 PM - 03:00 PM",
    "03:00 PM - 04:30 PM",
    "04:30 PM - 06:00 PM",
    "06:00 PM - 07:30 PM"
  ];

  // Auto-calculate expected price based on category and style choices
  const calculateEstimate = () => {
    if (prefilledPrice) return prefilledPrice;

    let base = 150; // Normal Blouse
    if (category === "Sudi") base = 500;
    else if (category === "Lining Blouse") base = 250;
    else if (category === "Aari Work Blouse") base = 1500;
    else if (category === "Embroidered Blouse") base = 800;
    else if (category === "School Uniform") base = 600;
    else if (category === "Coat") base = 1200;
    else if (category === "Skirt") base = 400;

    // Add styling charges
    if (aariWork) base += 1000;
    if (embroidery) base += 500;
    if (linings) base += 100;
    
    return base;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!customerName || !phone || !email || !date) {
        alert("Please fill in your name, contact phone, email, and preferred date.");
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const billAmt = calculateEstimate();

    const bookingPayload = {
      customerName,
      phone,
      email,
      category,
      date,
      timeSlot,
      measurements: measurementType === "custom" ? {
        chest, waist, hip, length, shoulder, sleeve, neckFront, neckBack, customNote
      } : { customNote: measurementType === "boutique" ? "Client will provide physical measurements during the fitting trial at the Karur boutique." : "Standard medium size selected" },
      stylePreferences: {
        neckStyle,
        handStyle,
        linings: linings || category === "Lining Blouse",
        embroidery: embroidery || category === "Embroidered Blouse",
        aariWork: aariWork || category === "Aari Work Blouse",
        specialInstructions
      },
      billAmount: billAmt
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingPayload)
      });

      if (response.ok) {
        const data = await response.json();
        setBookedDetails(data);
        onBookingSuccess(data);
      } else {
        alert("Something went wrong with the booking server. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to full-stack tailor server.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setBookedDetails(null);
    setStep(1);
    setCustomerName("");
    setPhone("");
    setEmail("");
    setDate("");
    setChest("");
    setWaist("");
    setHip("");
    setLength("");
    setShoulder("");
    setSleeve("");
    setNeckFront("");
    setNeckBack("");
    setCustomNote("");
    setSpecialInstructions("");
    setLinings(false);
    setEmbroidery(false);
    setAariWork(false);
  };

  if (bookedDetails) {
    return (
      <div className="bg-[#0a1830] text-white py-16 px-4 md:px-8 text-center flex items-center justify-center">
        <div className="max-w-2xl bg-royal-900 border border-gold-500/40 p-8 rounded-2xl shadow-2xl space-y-6 animate-fade-in relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-500 p-4 rounded-full text-royal-950 border-4 border-royal-900 shadow-xl shadow-gold-500/10">
            <CheckCircle size={35} className="stroke-[2.5]" />
          </div>

          <div className="pt-6 space-y-2">
            <h2 className="font-serif text-3xl font-bold text-gold-300">Appointment Confirmed!</h2>
            <p className="font-sans text-xs uppercase tracking-widest text-gold-100">Order ID: {bookedDetails.id}</p>
          </div>

          <div className="bg-royal-950 border border-gold-600/20 rounded-xl p-5 text-left space-y-3 font-sans text-xs text-gray-300">
            <div className="flex justify-between border-b border-gold-600/10 pb-2">
              <span className="font-bold text-white">Client Name:</span>
              <span>{bookedDetails.customerName}</span>
            </div>
            <div className="flex justify-between border-b border-gold-600/10 pb-2">
              <span className="font-bold text-white">Outfit Category:</span>
              <span>{bookedDetails.category}</span>
            </div>
            <div className="flex justify-between border-b border-gold-600/10 pb-2">
              <span className="font-bold text-white">Date & Slot:</span>
              <span className="text-gold-300 font-bold">{bookedDetails.date} ({bookedDetails.timeSlot})</span>
            </div>
            <div className="flex justify-between border-b border-gold-600/10 pb-2">
              <span className="font-bold text-white">Contact Phone:</span>
              <span>+91 {bookedDetails.phone}</span>
            </div>
            <div className="flex justify-between border-b border-gold-600/10 pb-2">
              <span className="font-bold text-white">Design Style:</span>
              <span>Neck: {bookedDetails.stylePreferences?.neckStyle}, Hand: {bookedDetails.stylePreferences?.handStyle}</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="font-serif font-bold text-gold-400 text-sm">Estimated Stitching Charges:</span>
              <span className="font-mono text-gold-400 text-sm font-extrabold">₹{bookedDetails.billAmount}</span>
            </div>
          </div>

          <div className="bg-gold-500/10 border border-gold-400/30 p-4 rounded-xl text-xs space-y-2 text-left">
            <h4 className="font-bold text-gold-300 flex items-center gap-1">
              <ShieldCheck size={14} />
              <span>Automated Email Logs Sent!</span>
            </h4>
            <p className="text-gray-300">
              An automated royal confirmation email has been dispatched to **{bookedDetails.email}** and CC'd to boutique owner at **kaviya.d2004@gmail.com**.
            </p>
            <p className="text-gray-400 text-[10px] italic">
              Please check your inbox (simulated in Admin) for full design measurement parameters and invoice receipts.
            </p>
          </div>

          <div className="bg-royal-950 p-4 rounded-xl border border-gold-600/10 text-xs text-left space-y-2">
            <h4 className="font-bold text-gold-200">💳 Instant Booking Payments</h4>
            <p className="text-gray-400">
              For secure cashless payments, you can scan the UPI QR code on your generated bill, or send UPI funds directly to **9159460780@ybl** (GEETHA D).
            </p>
          </div>

          <button
            onClick={() => {
              const confirmMsg = `Hello Geetha!\n\nI just booked a stitching appointment online!\n\n` +
                `🎫 *Order ID:* ${bookedDetails.id || "N/A"}\n` +
                `👤 *Name:* ${bookedDetails.customerName}\n` +
                `👗 *Category:* ${bookedDetails.category}\n` +
                `📅 *Date:* ${bookedDetails.date} (${bookedDetails.timeSlot})\n` +
                `💰 *Est. Amount:* ₹${bookedDetails.billAmount}\n\n` +
                `Please confirm my slot. Thank you!`;
              window.open(`https://wa.me/919159460780?text=${encodeURIComponent(confirmMsg)}`, "_blank");
            }}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-bold text-xs uppercase tracking-wider py-3 rounded-lg border border-emerald-400/30 transition-all flex items-center justify-center gap-2 shadow hover:scale-[1.01]"
          >
            <MessageSquare size={14} />
            <span>Send Confirmation to WhatsApp (+91 91594 60780)</span>
          </button>

          <div className="flex gap-4 pt-4">
            <button
              onClick={handleReset}
              className="flex-1 border border-gold-500/50 text-gold-200 hover:bg-gold-500/10 py-2.5 rounded-lg text-xs uppercase font-sans font-bold tracking-wider transition-colors"
            >
              Book Another Style
            </button>
            <button
              onClick={() => {
                // Trigger navigation to invoice page
                const event = new CustomEvent("navigateTo", { detail: "billing" });
                window.dispatchEvent(event);
              }}
              className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 text-royal-950 font-sans font-extrabold text-xs uppercase tracking-wider py-2.5 rounded-lg border border-gold-300/40 transition-all shadow shadow-gold-500/15"
            >
              Print Stitching Bill
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a1830] text-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-xs text-gold-300 font-sans tracking-widest uppercase">
            <Calendar size={13} className="text-gold-400" />
            <span>Fittings Booking Engine</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
            Reserve Your <span className="text-gold-300">Stitching Consultation</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-400 max-w-xl mx-auto">
            Book an appointment with GEETHA D at Koyampalli. Choose custom measurements, neckline detailing, and receive instant digital bills.
          </p>
        </div>

        {/* WhatsApp Instant Booking Banner */}
        <div className="bg-[#eafaf1] border border-emerald-400/40 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left shadow-lg">
          <div className="space-y-1">
            <h4 className="font-serif text-lg font-bold text-emerald-800 flex items-center justify-center md:justify-start gap-2">
              <MessageSquare size={20} className="text-emerald-600" />
              <span>Book Instantly on WhatsApp</span>
            </h4>
            <p className="text-xs text-gray-700 max-w-xl leading-relaxed">
              Skip the forms entirely! Chat directly with <strong>GEETHA D</strong> at <strong className="text-emerald-800 font-bold">+91 91594 60780</strong>. Click the button to automatically draft your custom booking specifications directly into WhatsApp!
            </p>
          </div>
          <button
            type="button"
            onClick={handleWhatsAppBooking}
            style={{ color: "#ffffff !important" }}
            className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shrink-0 shadow-md border-0 cursor-pointer"
          >
            <MessageSquare size={16} />
            <span style={{ color: "#ffffff" }}>Book via WhatsApp</span>
          </button>
        </div>

        {/* Multi-step progress bar */}
        <div className="flex justify-between items-center max-w-md mx-auto py-2">
          {[1, 2, 3].map((stepNum) => (
            <React.Fragment key={stepNum}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-sans border-2 transition-all ${
                  step >= stepNum 
                    ? "bg-gold-500 border-gold-400 text-royal-950 shadow-md shadow-gold-500/15" 
                    : "border-gold-600/30 text-gray-400"
                }`}>
                  {stepNum}
                </div>
                <span className="text-xs text-gray-400 font-medium hidden sm:inline">
                  {stepNum === 1 ? "Details" : stepNum === 2 ? "Fittings" : "Styling"}
                </span>
              </div>
              {stepNum < 3 && <div className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${step > stepNum ? "bg-gold-500" : "bg-gold-600/20"}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Booking Form Card */}
        <form onSubmit={handleSubmit} className="bg-royal-900/60 border border-gold-600/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
          
          {/* STEP 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-serif text-xl font-bold text-gold-200 border-b border-gold-600/15 pb-2">
                Client & Booking Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Your Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400 transition-colors"
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400 transition-colors"
                    placeholder="e.g. 9159460780"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400 transition-colors"
                    placeholder="kaviya.d2004@gmail.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gold-600/10 pt-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Dress Stitch Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="Sudi">Sudi / Churidar (₹500)</option>
                    <option value="Normal Blouse">Normal Blouse (₹150)</option>
                    <option value="Lining Blouse">Lining Blouse (₹250)</option>
                    <option value="Aari Work Blouse">Aari Work Blouse (₹1500)</option>
                    <option value="Embroidered Blouse">Embroidered Blouse (₹800)</option>
                    <option value="School Uniform">School Uniform Set (₹600)</option>
                    <option value="Coat">Ladies Coat / Blazer (₹1200)</option>
                    <option value="Skirt">Umbrella / Long Skirt (₹400)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Preferred Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Measurements Setup */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-serif text-xl font-bold text-gold-200 border-b border-gold-600/15 pb-2">
                Fittings & Measurements Profile
              </h3>

              <div className="flex gap-3 justify-center mb-6">
                {[
                  { id: "boutique", label: "Trial at boutique (Highly Recommended)" },
                  { id: "custom", label: "Provide custom measurements now" },
                  { id: "standard", label: "Use standard Medium size template" }
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMeasurementType(option.id as any)}
                    className={`flex-1 p-3 border rounded-lg text-xs font-sans font-medium transition-all ${
                      measurementType === option.id 
                        ? "bg-gold-500/10 border-gold-400 text-gold-300 shadow" 
                        : "border-gold-600/15 bg-royal-950/40 text-gray-400 hover:border-gold-600/30"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {measurementType === "custom" ? (
                <div className="space-y-4">
                  <p className="text-[11px] text-gold-300 font-sans italic bg-gold-950/20 border border-gold-600/10 p-2.5 rounded">
                    Please provide measurements in **inches**. If you're unsure about any parameters, you can leave them blank and we can adjust during fittings.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Chest / Bust size</label>
                      <input
                        type="text"
                        value={chest}
                        onChange={(e) => setChest(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none focus:border-gold-400"
                        placeholder="e.g. 34"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Waist size</label>
                      <input
                        type="text"
                        value={waist}
                        onChange={(e) => setWaist(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none focus:border-gold-400"
                        placeholder="e.g. 28"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Hips (for Sudi/skirts)</label>
                      <input
                        type="text"
                        value={hip}
                        onChange={(e) => setHip(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none focus:border-gold-400"
                        placeholder="e.g. 38"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Garment Length</label>
                      <input
                        type="text"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                        placeholder="e.g. 14 or 42"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Shoulder Width</label>
                      <input
                        type="text"
                        value={shoulder}
                        onChange={(e) => setShoulder(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                        placeholder="e.g. 14.5"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Sleeve / Hand length</label>
                      <input
                        type="text"
                        value={sleeve}
                        onChange={(e) => setSleeve(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                        placeholder="e.g. 10.5"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Front Neck Depth</label>
                      <input
                        type="text"
                        value={neckFront}
                        onChange={(e) => setNeckFront(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                        placeholder="e.g. 6.5"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-400 font-bold mb-1">Back Neck Depth</label>
                      <input
                        type="text"
                        value={neckBack}
                        onChange={(e) => setNeckBack(e.target.value)}
                        className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                        placeholder="e.g. 8"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Measurement remarks / notes</label>
                    <textarea
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      rows={2}
                      className="w-full bg-royal-950 text-white text-xs border border-gold-600/20 rounded-lg p-2.5 outline-none focus:border-gold-400"
                      placeholder="e.g., stitch loose fit, keep lining sleeve transparent, etc."
                    />
                  </div>
                </div>
              ) : measurementType === "boutique" ? (
                <div className="bg-royal-950 border border-gold-600/20 rounded-xl p-6 text-center space-y-4 max-w-lg mx-auto">
                  <Scissors className="text-gold-400 mx-auto stroke-[1.5]" size={40} />
                  <h4 className="font-serif text-lg font-bold text-gold-300">Physical Fitting Consult at Karur Outlet</h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    You've selected "Trial at boutique". Simply carry your fabric/material to our shop at **2/8 East Kudi Street, Koyampalli, Karur**. GEETHA D will physically take your precise measurements and discuss lining materials and neck pattern catalogs in person.
                  </p>
                  <p className="text-[10px] text-gold-400/90 font-mono">
                    No measurements needed online!
                  </p>
                </div>
              ) : (
                <div className="bg-royal-950 border border-gold-600/20 rounded-xl p-6 text-center space-y-4 max-w-lg mx-auto">
                  <h4 className="font-serif text-lg font-bold text-gold-300">Standard Medium Size Profile</h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    We'll style using our standard boutique medium size template (Chest: 36\", Waist: 30\", Hips: 40\", Shoulder: 15\"). Perfect for everyday readymade custom patterns. You can still modify during final trial reviews!
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Styling Preferences */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-serif text-xl font-bold text-gold-200 border-b border-gold-600/15 pb-2">
                Designer Styling Choices & Confirm
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Neckline Pattern Style</label>
                  <select
                    value={neckStyle}
                    onChange={(e) => setNeckStyle(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="Standard Round Neck">Standard Round Neck</option>
                    <option value="Elegant Sweetheart Neck (+₹80)">Elegant Sweetheart Neck (+₹80)</option>
                    <option value="Royal Boat Neck (+₹100)">Royal Boat Neck (+₹100)</option>
                    <option value="Designer Pot Neck with Dori tassels (+₹180)">Designer Pot Neck with Dori tassels (+₹180)</option>
                    <option value="Intricate Keyhole / Scallop Neck (+₹120)">Intricate Keyhole / Scallop Neck (+₹120)</option>
                    <option value="Sophisticated High Collar (+₹150)">Sophisticated High Collar (+₹150)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Sleeve / Hand Style</label>
                  <select
                    value={handStyle}
                    onChange={(e) => setHandStyle(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400"
                  >
                    <option value="Standard Normal Sleeves">Standard Normal Sleeves</option>
                    <option value="Traditional Puff Sleeves (+₹120)">Traditional Puff Sleeves (+₹120)</option>
                    <option value="Royal Elbow Length with Piping (+₹90)">Royal Elbow Length with Piping (+₹90)</option>
                    <option value="Designer Bell / Umbrella Sleeves (+₹150)">Designer Bell / Umbrella Sleeves (+₹150)</option>
                    <option value="Sleek Cap Sleeves with Scallops (+₹100)">Sleek Cap Sleeves with Scallops (+₹100)</option>
                    <option value="Trendy 3/4 Sleeves (+₹70)">Trendy 3/4 Sleeves (+₹70)</option>
                  </select>
                </div>
              </div>

              {/* Handcrafted add-ons */}
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Addon Embellishments</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setLinings(!linings)}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer text-xs ${
                      linings ? "bg-gold-500/10 border-gold-500 text-white" : "border-gold-600/15 bg-royal-950/40 text-gray-300"
                    }`}
                  >
                    <span>Lining Material (+₹100)</span>
                    <input type="checkbox" checked={linings} readOnly className="pointer-events-none accent-gold-500" />
                  </div>
                  <div
                    onClick={() => setEmbroidery(!embroidery)}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer text-xs ${
                      embroidery ? "bg-gold-500/10 border-gold-500 text-white" : "border-gold-600/15 bg-royal-950/40 text-gray-300"
                    }`}
                  >
                    <span>Floral Embroidery (+₹500)</span>
                    <input type="checkbox" checked={embroidery} readOnly className="pointer-events-none accent-gold-500" />
                  </div>
                  <div
                    onClick={() => setAariWork(!aariWork)}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer text-xs ${
                      aariWork ? "bg-gold-500/10 border-gold-500 text-white" : "border-gold-600/15 bg-royal-950/40 text-gray-300"
                    }`}
                  >
                    <span>Bridal Aari Work (+₹1000)</span>
                    <input type="checkbox" checked={aariWork} readOnly className="pointer-events-none accent-gold-500" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Special Instructions / Requests</label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  rows={2}
                  className="w-full bg-royal-950 text-white text-xs border border-gold-600/20 rounded-lg p-2.5 outline-none focus:border-gold-400"
                  placeholder="Tell Geetha about stitching details, matching lining colors, hook directions, button patterns, etc."
                />
              </div>

              {/* Estimate Summary Widget */}
              <div className="bg-gold-500/10 border border-gold-400/40 p-4 rounded-xl flex flex-wrap justify-between items-center gap-4">
                <div className="text-left font-sans">
                  <p className="text-xs uppercase font-extrabold tracking-wider text-gold-300">Stitching Quote Estimate</p>
                  <p className="text-[10px] text-gray-400 mt-1">Based on category, neckline choice, and custom attachments</p>
                </div>
                <div className="text-right">
                  <span className="font-serif text-2xl font-black text-gold-400">₹{calculateEstimate()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Stepper buttons */}
          <div className="flex justify-between items-center border-t border-gold-600/20 pt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="border border-gold-500/50 hover:bg-gold-500/10 text-gold-300 px-5 py-2.5 rounded-lg text-xs uppercase font-sans font-bold flex items-center gap-1.5 transition-all"
              >
                <ChevronLeft size={14} />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-gold-500 hover:bg-gold-400 text-royal-950 px-6 py-2.5 rounded-lg text-xs uppercase font-sans font-extrabold flex items-center gap-1 shadow transition-all ml-auto"
              >
                <span>Continue</span>
                <ChevronRight size={14} />
              </button>
            ) : (
              <div className="flex flex-wrap gap-3 ml-auto justify-end">
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-lg text-xs uppercase font-sans font-bold tracking-wider transition-all flex items-center gap-1.5 shadow shadow-emerald-500/10 hover:scale-[1.02] cursor-pointer"
                >
                  <MessageSquare size={14} />
                  <span>Book & Send via WhatsApp</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-royal-950 px-6 py-3 rounded-lg text-xs uppercase font-sans font-black tracking-wider transition-all shadow shadow-gold-500/10 disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                >
                  {submitting ? (
                    <span>Reserving Fitting...</span>
                  ) : (
                    <>
                      <Scissors size={14} className="stroke-[2.5]" />
                      <span>Confirm Fitting Online</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
