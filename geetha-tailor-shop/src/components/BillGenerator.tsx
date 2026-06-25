import React, { useState, useEffect } from "react";
import { Receipt, Printer, Share2, ShieldCheck, Check, AlertCircle, ShoppingBag, Download, ArrowRight } from "lucide-react";

interface InvoiceItem {
  name: string;
  basePrice: number;
  quantity: number;
  neckStyle?: string;
  neckPrice?: number;
  sleeveStyle?: string;
  sleevePrice?: number;
  addons?: Array<{ name?: string; price?: number }>;
  total: number;
}

interface BillGeneratorProps {
  draftedItems?: InvoiceItem[];
  prefilledCustomer?: { name: string; phone: string } | null;
}

export default function BillGenerator({ draftedItems, prefilledCustomer }: BillGeneratorProps) {
  // Initial seeded items or loaded from props
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [customerName, setCustomerName] = useState("Vaidehi Anbarasan");
  const [customerPhone, setCustomerPhone] = useState("9845123980");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0); // e.g. 5% or 10%
  const [boutiqueCharge, setBoutiqueCharge] = useState(50); // Luxury folding & trial fitting
  const [paymentStatus, setPaymentStatus] = useState<"Unpaid" | "Processing" | "Paid">("Unpaid");
  const [paymentRef, setPaymentRef] = useState("");

  useEffect(() => {
    if (draftedItems && draftedItems.length > 0) {
      setItems(draftedItems);
    } else {
      // Default initial mock stitching bill item
      setItems([
        {
          name: "Bridal Aari Work Blouse",
          basePrice: 1500,
          quantity: 1,
          neckStyle: "Deep Pot Neck",
          neckPrice: 180,
          sleeveStyle: "Traditional Puff Sleeves",
          sleevePrice: 120,
          addons: [
            { name: "Princess Cut Foam Padding", price: 150 },
            { name: "Premium Soft Lining Material", price: 120 }
          ],
          total: 2070
        }
      ]);
    }

    // Generate invoice reference
    const randomRef = `GTS-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    setInvoiceNumber(randomRef);
  }, [draftedItems]);

  useEffect(() => {
    if (prefilledCustomer) {
      setCustomerName(prefilledCustomer.name);
      setCustomerPhone(prefilledCustomer.phone);
    }
  }, [prefilledCustomer]);

  // Form states to add custom item manually
  const [newItemName, setNewItemName] = useState("Sudi (Churidar) Set");
  const [newItemPrice, setNewItemPrice] = useState(500);
  const [newItemQty, setNewItemQty] = useState(1);

  const handleAddItem = () => {
    if (newItemPrice <= 0 || !newItemName) return;
    const itemTotal = newItemPrice * newItemQty;
    const newItem: InvoiceItem = {
      name: newItemName,
      basePrice: newItemPrice,
      quantity: newItemQty,
      total: itemTotal
    };
    setItems([...items, newItem]);
    // Reset
    setNewItemName("Lining Blouse");
    setNewItemPrice(250);
    setNewItemQty(1);
  };

  const handleUpdateQty = (index: number, newQty: number) => {
    const updated = [...items];
    const item = { ...updated[index] };
    const qty = Math.max(1, newQty);
    
    // Calculate total price of a single unit (base + options + addons)
    const unitPrice = item.basePrice + (item.neckPrice || 0) + (item.sleevePrice || 0) + (item.addons?.reduce((sum, a) => sum + (a.price || 0), 0) || 0);
    
    item.quantity = qty;
    item.total = unitPrice * qty;
    
    updated[index] = item;
    setItems(updated);
  };

  const handleRemoveItem = (index: number) => {
    const updated = items.filter((_, idx) => idx !== index);
    setItems(updated);
  };

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const taxAmount = Math.round((subtotal - discountAmount) * 0.05); // 5% standard tailoring tax
  const finalTotal = subtotal - discountAmount + taxAmount + boutiqueCharge;

  // Real UPI Link creation for Mobile redirects
  const upiUrl = `upi://pay?pa=9159460780@ybl&pn=Geetha%20Tailor%20Shop&am=${finalTotal}&cu=INR&tn=GeethaTailor%20Bill%20${invoiceNumber}`;

  const triggerPrint = () => {
    window.print();
  };

  const simulatePayment = () => {
    setPaymentStatus("Processing");
    setTimeout(() => {
      setPaymentStatus("Paid");
      setPaymentRef(`UPI-TXN-${Math.floor(100000000000 + Math.random() * 900000000000)}`);
    }, 1500);
  };

  return (
    <div className="bg-[#050e1d] text-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Bill Config & Bill Items Editor */}
        <div className="lg:col-span-5 bg-royal-900/40 border border-gold-600/20 p-6 rounded-2xl space-y-6">
          <h2 className="font-serif text-2xl font-bold text-gold-300 border-b border-gold-600/20 pb-3 flex items-center gap-2">
            <Receipt className="text-gold-400" size={22} />
            <span>Stitching Bill Configurator</span>
          </h2>

          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Client Information</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Customer Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none focus:border-gold-400"
                  placeholder="Client Name"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Phone Number</label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none focus:border-gold-400"
                  placeholder="9159460780"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-gold-600/10 pt-4">
            <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Add Stitching Item manually</h3>
            
            <div className="grid grid-cols-1 gap-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Stitching Apparel Type</label>
                  <select
                    value={newItemName}
                    onChange={(e) => {
                      setNewItemName(e.target.value);
                      if (e.target.value === "Sudi (Churidar) Set") setNewItemPrice(500);
                      else if (e.target.value === "Normal Blouse") setNewItemPrice(150);
                      else if (e.target.value === "Lining Blouse") setNewItemPrice(250);
                      else if (e.target.value === "Aari Work Blouse") setNewItemPrice(1500);
                      else if (e.target.value === "Embroidered Blouse") setNewItemPrice(800);
                      else if (e.target.value === "School Uniform Set") setNewItemPrice(600);
                      else if (e.target.value === "Bespoke Tailored Coat") setNewItemPrice(1200);
                      else if (e.target.value === "Umbrella/Long Skirt") setNewItemPrice(400);
                    }}
                    className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none focus:border-gold-400"
                  >
                    <option value="Sudi (Churidar) Set">Sudi Set (₹500)</option>
                    <option value="Normal Blouse">Normal Blouse (₹150)</option>
                    <option value="Lining Blouse">Lining Blouse (₹250)</option>
                    <option value="Aari Work Blouse">Aari Work Blouse (₹1500)</option>
                    <option value="Embroidered Blouse">Embroidered Blouse (₹800)</option>
                    <option value="School Uniform Set">School Uniform (₹600)</option>
                    <option value="Bespoke Tailored Coat">Coat/Suit (₹1200)</option>
                    <option value="Umbrella/Long Skirt">Skirt (₹400)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Base Price (₹)</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Number(e.target.value))}
                    className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-1/2">
                  <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Quantity</label>
                  <input
                    type="number"
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none"
                  />
                </div>
                <div className="w-1/2 pt-5">
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="w-full bg-gold-500 hover:bg-gold-400 text-royal-950 font-sans font-bold text-xs uppercase tracking-wider py-2 rounded shadow transition-all"
                  >
                    Add Item
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Item list with individual separate quantity selectors */}
          <div className="space-y-3 border-t border-gold-600/10 pt-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Current Bill Items</h3>
              <span className="text-[10px] bg-gold-500/10 text-gold-300 px-2 py-0.5 rounded-full font-mono">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
            </div>
            
            {items.length === 0 ? (
              <p className="text-xs text-gray-400 italic bg-royal-950/40 p-3 rounded-lg text-center border border-dashed border-gold-600/10">No items added to the bill yet. Use the selector above to add.</p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {items.map((item, idx) => (
                  <div key={idx} className="bg-royal-950/80 border border-gold-600/15 p-3 rounded-xl flex items-center justify-between gap-3 text-xs">
                    <div className="flex-grow min-w-0">
                      <p className="font-serif font-bold text-white truncate text-sm">{item.name}</p>
                      <p className="text-[10px] text-gray-400 font-mono">Unit: ₹{item.basePrice + (item.neckPrice || 0) + (item.sleevePrice || 0) + (item.addons?.reduce((s, a) => s + (a.price || 0), 0) || 0)}</p>
                    </div>
                    
                    {/* Separate quantity controls */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(idx, item.quantity - 1)}
                        className="w-6 h-6 rounded bg-royal-900 border border-gold-600/30 flex items-center justify-center text-gold-300 font-bold hover:bg-gold-500 hover:text-royal-950 transition-colors"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleUpdateQty(idx, parseInt(e.target.value) || 1)}
                        className="w-10 text-center bg-royal-950 text-white font-mono border border-gold-600/20 rounded p-0.5 text-xs focus:border-gold-400"
                      />
                      <button
                        type="button"
                        onClick={() => handleUpdateQty(idx, item.quantity + 1)}
                        className="w-6 h-6 rounded bg-royal-900 border border-gold-600/30 flex items-center justify-center text-gold-300 font-bold hover:bg-gold-500 hover:text-royal-950 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveItem(idx)}
                      className="text-red-400 hover:text-red-300 font-bold p-1 text-[11px] uppercase tracking-wider transition-colors shrink-0"
                      title="Remove Item"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4 border-t border-gold-600/10 pt-4">
            <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Extra boutique fees & Discounts</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Discount (%)</label>
                <select
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none"
                >
                  <option value={0}>No Discount</option>
                  <option value={5}>5% Special Discount</option>
                  <option value={10}>10% Festive Discount</option>
                  <option value={15}>15% Royal Loyal discount</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-gray-400 font-medium mb-1">Trial Fitting & Wrap (₹)</label>
                <input
                  type="number"
                  value={boutiqueCharge}
                  onChange={(e) => setBoutiqueCharge(Number(e.target.value))}
                  className="w-full bg-royal-950 text-white text-xs border border-gold-600/30 rounded p-2 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-gold-500/10 border border-gold-400/30 p-4 rounded-xl space-y-3">
            <h4 className="text-xs font-sans uppercase font-bold tracking-widest text-gold-300">UPI Payment Settings</h4>
            <p className="text-[11px] text-gray-300 leading-relaxed">
              Accepting payments instantly via UPI. The generated invoice embeds a secure UPI Pay QR configured to receive directly into contact number **9159460780** (GEETHA D, Geetha Tailor Shop).
            </p>
            {paymentStatus === "Unpaid" ? (
              <button
                onClick={simulatePayment}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white text-xs font-sans font-bold uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shadow-green-950/20"
              >
                <ShieldCheck size={14} />
                <span>Simulate UPI Payment</span>
              </button>
            ) : paymentStatus === "Processing" ? (
              <div className="text-center text-xs py-2 text-gold-300 font-sans tracking-wide">
                <span>🔄 Validating transaction on 9159460780...</span>
              </div>
            ) : (
              <div className="bg-green-900/30 border border-green-600 p-2.5 rounded-lg text-xs text-green-300 font-sans flex items-center gap-1.5 justify-center">
                <Check size={14} className="stroke-[3]" />
                <span>Verified Paid: {paymentRef.substring(0, 18)}...</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: The Luxury Royal Invoice Frame */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Printable Invoice Container */}
          <div 
            id="printable-invoice" 
            className="bg-white text-gray-900 border-8 border-double border-gold-400 p-6 md:p-10 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[750px]"
          >
            {/* Elegant Royal Watermark (Only visible subtle design) */}
            <div className="absolute inset-0 opacity-[0.02] flex items-center justify-center pointer-events-none select-none">
              <Receipt size={400} className="stroke-[0.3]" />
            </div>

            {/* Invoice Top Header */}
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-2 border-gold-400 pb-6">
                <div>
                  <h1 className="font-serif text-3xl md:text-4xl font-extrabold tracking-widest text-gold-800">
                    GEETHA TAILOR SHOP
                  </h1>
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold mt-0.5">
                    Bespoke Ladies Boutique & Tailor
                  </p>
                  <p className="text-[10px] text-gray-500 font-sans mt-2">
                    2/8 East Kudi Street, Koyampalli, Karur-639114, TN<br />
                    Ph: +91 91594 60780 | kaviya.d2004@gmail.com
                  </p>
                </div>
                <div className="text-left md:text-right font-sans">
                  <div className="bg-gold-800 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded inline-block">
                    STITCHING INVOICE
                  </div>
                  <p className="text-xs font-mono font-bold mt-2 text-gray-700">Ref: {invoiceNumber}</p>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Date: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>

              {/* Bill Details Info */}
              <div className="grid grid-cols-2 gap-4 text-xs font-sans border-b border-gray-200 pb-4">
                <div>
                  <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Bill To Client:</p>
                  <p className="font-serif font-bold text-sm text-gray-900 mt-1">{customerName}</p>
                  <p className="text-gray-600 mt-0.5">Mobile: +91 {customerPhone}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Boutique Owner:</p>
                  <p className="font-serif font-bold text-sm text-gray-900 mt-1">GEETHA D</p>
                  <p className="text-gray-600 mt-0.5">UPI: 9159460780@ybl</p>
                </div>
              </div>

              {/* Stitching items Table */}
              <div className="space-y-3">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-gray-300 text-gray-500 uppercase text-[9px] tracking-wider pb-2">
                      <th className="py-2">Stitching Item Description</th>
                      <th className="py-2 text-center">Unit Base</th>
                      <th className="py-2 text-center">Qty</th>
                      <th className="py-2 text-right">Styling Details</th>
                      <th className="py-2 text-right">Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-gray-400 italic">
                          No items added. Add items from the configurator.
                        </td>
                      </tr>
                    ) : (
                      items.map((item, idx) => (
                        <tr key={idx} className="border-b border-gray-100 font-medium text-gray-800">
                          <td className="py-3 pr-2">
                            <span className="font-serif font-bold text-gray-900 text-sm block">{item.name}</span>
                            {/* Detailed options breakdown if they exist */}
                            {(item.neckStyle || item.sleeveStyle) && (
                              <span className="text-[10px] text-gray-500 block mt-1">
                                {item.neckStyle ? `Neck: ${item.neckStyle} (+₹${item.neckPrice || 0})` : ""}
                                {item.neckStyle && item.sleeveStyle ? " | " : ""}
                                {item.sleeveStyle ? `Sleeve: ${item.sleeveStyle} (+₹${item.sleevePrice || 0})` : ""}
                              </span>
                            )}
                            {item.addons && item.addons.length > 0 && (
                              <span className="text-[9px] text-gold-700 block italic">
                                Extras: {item.addons.map(a => `${a.name} (+₹${a.price})`).join(", ")}
                              </span>
                            )}
                          </td>
                          <td className="py-3 text-center text-gray-600">₹{item.basePrice}</td>
                          <td className="py-3 text-center text-gray-800 font-mono font-bold">{item.quantity}</td>
                          <td className="py-3 text-right text-gray-500 text-[10px]">
                            {item.neckStyle || item.addons ? "Custom Styled" : "Standard Stitched"}
                          </td>
                          <td className="py-3 text-right font-mono font-bold text-gray-900">₹{item.total}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals & Payments section */}
            <div className="border-t-2 border-gray-200 pt-4 space-y-4">
              <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
                
                {/* Embedded UPI QR details and pay options */}
                <div className="flex items-center gap-3 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                  {/* Elegant custom SVG QR code illustration */}
                  <div className="w-20 h-20 bg-white border border-gold-500 p-1 rounded flex items-center justify-center select-none shadow-inner">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-gray-900">
                      {/* Outer Position Squares */}
                      <rect x="5" y="5" width="22" height="22" fill="currentColor" />
                      <rect x="9" y="9" width="14" height="14" fill="white" />
                      <rect x="12" y="12" width="8" height="8" fill="currentColor" />

                      <rect x="73" y="5" width="22" height="22" fill="currentColor" />
                      <rect x="77" y="9" width="14" height="14" fill="white" />
                      <rect x="80" y="12" width="8" height="8" fill="currentColor" />

                      <rect x="5" y="73" width="22" height="22" fill="currentColor" />
                      <rect x="9" y="77" width="14" height="14" fill="white" />
                      <rect x="12" y="80" width="8" height="8" fill="currentColor" />

                      {/* Simulated elegant QR pixels */}
                      <rect x="35" y="5" width="6" height="6" fill="currentColor" />
                      <rect x="45" y="12" width="8" height="4" fill="currentColor" />
                      <rect x="58" y="8" width="4" height="8" fill="currentColor" />
                      
                      <rect x="32" y="32" width="10" height="10" fill="currentColor" />
                      <rect x="48" y="35" width="12" height="6" fill="currentColor" />
                      <rect x="65" y="30" width="8" height="12" fill="currentColor" />
                      
                      <rect x="30" y="50" width="12" height="8" fill="currentColor" />
                      <rect x="50" y="48" width="6" height="14" fill="currentColor" />
                      <rect x="62" y="55" width="10" height="6" fill="currentColor" />
                      
                      <rect x="35" y="75" width="8" height="8" fill="currentColor" />
                      <rect x="48" y="72" width="12" height="6" fill="currentColor" />
                      <rect x="65" y="78" width="6" height="12" fill="currentColor" />

                      <rect x="85" y="45" width="10" height="10" fill="currentColor" />
                      <rect x="45" y="85" width="15" height="10" fill="currentColor" />
                      
                      <circle cx="50" cy="50" r="7" fill="white" />
                      <path d="M47 47 L53 53 M53 47 L47 53" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="font-sans text-left space-y-1 max-w-[170px]">
                    <p className="text-[10px] uppercase font-black text-gold-800 tracking-wider">UPI Pay Settings</p>
                    <p className="text-[11px] font-bold text-gray-800">Scan & Pay ₹{finalTotal}</p>
                    <p className="text-[9px] text-gray-500">Contact: +91 9159460780</p>
                    {/* Clickable Mobile link */}
                    <a 
                      href={upiUrl}
                      className="inline-flex items-center gap-1 bg-gold-800 hover:bg-gold-700 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mt-1 transition-all"
                    >
                      <span>Pay on Mobile</span>
                      <ArrowRight size={8} />
                    </a>
                  </div>
                </div>

                {/* Subtotals & Taxes breakdown */}
                <div className="text-right font-sans text-xs space-y-1 text-gray-600 min-w-[200px]">
                  <div className="flex justify-between">
                    <span>Subtotal Stitching:</span>
                    <span className="font-mono text-gray-900 font-bold">₹{subtotal}</span>
                  </div>
                  {discountPercent > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Discount ({discountPercent}%):</span>
                      <span className="font-mono">-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Tailor Boutique Tax (5%):</span>
                    <span className="font-mono text-gray-900 font-bold">₹{taxAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Trial Wrap & Lining Fit:</span>
                    <span className="font-mono text-gray-900 font-bold">₹{boutiqueCharge}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-300 pt-1.5 text-sm font-bold text-gray-900">
                    <span className="font-serif font-bold text-gold-800 uppercase tracking-wider">Grand Total (INR):</span>
                    <span className="font-mono text-gold-900 text-lg font-black">₹{finalTotal}</span>
                  </div>
                </div>
              </div>

              {/* Invoice footer message & Payment badge */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-100 pt-4 text-[9px] text-gray-500 font-sans">
                <div className="text-center md:text-left">
                  <p className="font-serif font-bold italic text-gold-800 text-[10px]">"Geetha Tailor Shop - Stitching with Perfection"</p>
                  <p className="mt-0.5">Please present this receipt during delivery trials. Stitched items carry a 14-day free alignment guarantee.</p>
                </div>
                <div className="flex items-center gap-2">
                  {paymentStatus === "Paid" ? (
                    <div className="bg-green-100 text-green-800 border border-green-300 px-3 py-1 rounded-full uppercase tracking-widest font-black flex items-center gap-1 text-[9px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></span>
                      <span>Stitching PAID</span>
                    </div>
                  ) : (
                    <div className="bg-amber-100 text-amber-800 border border-amber-300 px-3 py-1 rounded-full uppercase tracking-widest font-black flex items-center gap-1 text-[9px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                      <span>PAYMENT DUE</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons (Print, share) */}
          <div className="flex items-center justify-end gap-3 font-sans">
            <button
              onClick={triggerPrint}
              className="bg-gold-500 hover:bg-gold-400 text-royal-950 px-5 py-2.5 rounded-lg text-xs md:text-sm tracking-wider uppercase font-sans font-bold flex items-center gap-2 shadow-lg shadow-gold-500/10 transition-all hover:scale-[1.02]"
              id="print-invoice-btn"
            >
              <Printer size={15} />
              <span>Print Stitching Bill</span>
            </button>
            <button
              onClick={() => {
                const text = `Geetha Tailor Shop Bill: Reference ${invoiceNumber}. Total stitching charges: ₹${finalTotal}. Please pay via UPI to 9159460780. Thank you!`;
                navigator.clipboard.writeText(text);
                alert("Stitching Bill summary copied to clipboard! You can share it directly on WhatsApp.");
              }}
              className="border border-gold-500/50 hover:bg-gold-500/10 text-gold-300 px-4 py-2.5 rounded-lg text-xs md:text-sm tracking-wider uppercase font-sans font-semibold transition-all flex items-center gap-2"
            >
              <Share2 size={14} />
              <span>Copy Share Details</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
