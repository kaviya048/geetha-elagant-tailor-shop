import React, { useState, useEffect } from "react";
import { Key, Users, BookOpen, Mail, Sparkles, Plus, Trash2, Edit, Check, Eye, HelpCircle } from "lucide-react";
import { Booking, GalleryItem, EmailLog } from "../types";

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"bookings" | "gallery" | "emails" | "ai">("bookings");

  // DB States
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [emails, setEmails] = useState<EmailLog[]>([]);

  // Add Gallery Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<any>("Sudi");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newPrice, setNewPrice] = useState(500);
  const [newDescription, setNewDescription] = useState("");
  const [newTagsString, setNewTagsString] = useState("");

  // Gemini AI Stylist Form State
  const [aiOccasion, setAiOccasion] = useState("Traditional Wedding");
  const [aiFabric, setAiFabric] = useState("Pure Kanchipuram Silk");
  const [aiCategory, setAiCategory] = useState("Aari Work Blouse");
  const [aiPrefs, setAiPrefs] = useState("Keep classic temple neck, heavy gold zardozi detailing, elegant tassels");
  const [aiStylingResult, setAiStylingResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Selected Booking details for Modal view
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
      fetchGallery();
      fetchEmails();
    }
  }, [isAuthenticated]);

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) setBookings(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  const fetchGallery = async () => {
    try {
      const res = await fetch("/api/gallery");
      if (res.ok) setGallery(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEmails = async () => {
    try {
      const res = await fetch("/api/emails");
      if (res.ok) setEmails(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "stitchesadmin" || password === "stitches" || password === "geetha" || password === "geethatailor") {
      setIsAuthenticated(true);
    } else {
      alert("Invalid boutique password! Hint: Use 'geetha' or 'stitches'");
    }
  };

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchBookings();
        fetchEmails(); // Reload emails as logs are auto-sent
        alert(`Order status updated to ${newStatus}. Simulated email dispatched!`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newImageUrl) {
      alert("Title and image URL are required.");
      return;
    }

    const payload = {
      title: newTitle,
      category: newCategory,
      imageUrl: newImageUrl,
      price: newPrice,
      description: newDescription,
      tags: newTagsString.split(",").map((t) => t.trim()).filter((t) => !!t),
    };

    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        fetchGallery();
        alert("Custom design added to storefront gallery!");
        // Reset
        setNewTitle("");
        setNewImageUrl("");
        setNewPrice(500);
        setNewDescription("");
        setNewTagsString("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Are you sure you want to remove this design from the storefront?")) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchGallery();
        alert("Design deleted successfully.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const generateAIStyling = async () => {
    setAiLoading(true);
    setAiStylingResult("");
    try {
      const res = await fetch("/api/ai/styling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          occasion: aiOccasion,
          fabricType: aiFabric,
          category: aiCategory,
          preferences: aiPrefs,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiStylingResult(data.recommendation);
      }
    } catch (err) {
      console.error(err);
      setAiStylingResult("Failed to query Gemini. Please verify your internet connection and API keys.");
    } finally {
      setAiLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-[#050e1d] text-white py-20 px-4 flex items-center justify-center font-sans">
        <div className="max-w-md w-full bg-royal-900 border border-gold-500/30 p-8 rounded-2xl shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex bg-gold-500 p-3 rounded-full text-royal-950 mb-2">
              <Key size={24} className="stroke-[2.5]" />
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-gold-300">Boutique Owner Portal</h2>
            <p className="text-xs text-gray-400">Access restricted to Geetha Tailor Shop administration.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold">Portal Access Token</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-royal-950 text-white border border-gold-600/30 rounded-lg p-3 text-xs outline-none focus:border-gold-400 text-center tracking-widest"
                placeholder="••••••••••••••"
              />
              <p className="text-[10px] text-gold-500 text-center italic mt-1">Hint: Type 'geetha' to log in</p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-royal-950 font-sans font-extrabold text-xs uppercase tracking-wider py-3 rounded-lg border border-gold-300/40 shadow transition-all"
            >
              Verify Authorization
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a1830] text-white py-12 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Admin Header info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gold-600/20 pb-6">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold-300">Geetha Tailor Shop Command Room</h2>
            <p className="text-xs text-gray-400">Manage client bookings, update custom gallery portfolios, and review automated notifications.</p>
          </div>
          
          <div className="flex gap-2">
            {[
              { id: "bookings", label: "Bookings", icon: Users },
              { id: "gallery", label: "Showcase Catalog", icon: BookOpen },
              { id: "emails", label: "Email Outbox Log", icon: Mail },
              { id: "ai", label: "Gemini AI Stylist", icon: Sparkles }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? "bg-gold-500 text-royal-950 border border-gold-400 shadow-lg shadow-gold-500/10"
                      : "bg-royal-900 border border-gold-600/15 text-gray-400 hover:text-gold-300"
                  }`}
                >
                  <Icon size={13} />
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: Bookings Management */}
        {activeTab === "bookings" && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="font-serif text-xl font-bold text-gold-200">Fitting & Stitching Bookings</h3>
            
            <div className="bg-royal-900/40 border border-gold-600/15 rounded-2xl overflow-hidden shadow">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-royal-950 text-gold-400 font-bold border-b border-gold-600/20 uppercase tracking-widest text-[9px]">
                  <tr>
                    <th className="p-4">Reference</th>
                    <th className="p-4">Client Name</th>
                    <th className="p-4">Contact Detail</th>
                    <th className="p-4">Fitting Schedule</th>
                    <th className="p-4">Design Item</th>
                    <th className="p-4">Current Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-600/10 text-gray-300">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-royal-950/40">
                      <td className="p-4 font-mono font-bold text-white whitespace-nowrap">{booking.id}</td>
                      <td className="p-4">
                        <p className="font-serif font-bold text-sm text-white">{booking.customerName}</p>
                        <p className="text-[10px] text-gray-500">Stitch Value: ₹{booking.billAmount}</p>
                      </td>
                      <td className="p-4">
                        <p>+91 {booking.phone}</p>
                        <p className="text-[10px] text-gray-500">{booking.email}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-gold-300 font-bold">{booking.date}</p>
                        <p className="text-[10px] text-gray-500">{booking.timeSlot}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-serif text-white">{booking.category}</p>
                        <p className="text-[10px] text-gold-400">
                          {booking.stylePreferences?.neckStyle || "Standard neck"} | {booking.stylePreferences?.handStyle || "Standard hands"}
                        </p>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase ${
                          booking.status === "Completed" ? "bg-green-500/15 text-green-400 border border-green-500/30" :
                          booking.status === "Approved" ? "bg-blue-500/15 text-blue-400 border border-blue-500/30" :
                          booking.status === "Cancelled" ? "bg-red-500/15 text-red-400 border border-red-500/30" :
                          "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedBooking(booking)}
                            className="bg-royal-950 hover:bg-gold-500/10 text-gold-300 p-2 rounded border border-gold-600/25"
                            title="View Measurements details"
                          >
                            <Eye size={13} />
                          </button>
                          
                          {booking.status === "Pending" && (
                            <button
                              onClick={() => handleStatusChange(booking.id, "Approved")}
                              className="bg-green-600 text-white px-2 py-1.5 rounded text-[10px] font-bold font-sans hover:bg-green-500"
                            >
                              Approve
                            </button>
                          )}

                          {booking.status === "Approved" && (
                            <button
                              onClick={() => handleStatusChange(booking.id, "Completed")}
                              className="bg-gold-500 text-royal-950 px-2 py-1.5 rounded text-[10px] font-bold font-sans hover:bg-gold-400"
                            >
                              Stitched (Ready)
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Selected Booking Measurements Modal Details */}
            {selectedBooking && (
              <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                <div className="bg-royal-900 border border-gold-500/40 max-w-lg w-full p-6 rounded-2xl space-y-4">
                  <h4 className="font-serif text-xl font-bold text-gold-300 border-b border-gold-600/10 pb-2">
                    Measurements Record: {selectedBooking.customerName}
                  </h4>
                  
                  <div className="grid grid-cols-3 gap-3 font-mono text-xs bg-royal-950 p-4 rounded-xl border border-gold-600/10 text-gold-200">
                    <div>
                      <span className="block text-[10px] uppercase text-gray-500">Chest</span>
                      <span className="font-bold text-white">{selectedBooking.measurements?.chest || "In-shop test"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-gray-500">Waist</span>
                      <span className="font-bold text-white">{selectedBooking.measurements?.waist || "In-shop test"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-gray-500">Hips</span>
                      <span className="font-bold text-white">{selectedBooking.measurements?.hip || "N/A"}</span>
                    </div>
                    <div className="border-t border-gold-600/10 pt-2">
                      <span className="block text-[10px] uppercase text-gray-500">Length</span>
                      <span className="font-bold text-white">{selectedBooking.measurements?.length || "In-shop test"}</span>
                    </div>
                    <div className="border-t border-gold-600/10 pt-2">
                      <span className="block text-[10px] uppercase text-gray-500">Shoulders</span>
                      <span className="font-bold text-white">{selectedBooking.measurements?.shoulder || "In-shop test"}</span>
                    </div>
                    <div className="border-t border-gold-600/10 pt-2">
                      <span className="block text-[10px] uppercase text-gray-500">Sleeves</span>
                      <span className="font-bold text-white">{selectedBooking.measurements?.sleeve || "In-shop test"}</span>
                    </div>
                    <div className="border-t border-gold-600/10 pt-2 col-span-3">
                      <span className="block text-[10px] uppercase text-gray-500">Styling parameters Note</span>
                      <p className="text-gray-300 mt-1">{selectedBooking.measurements?.customNote || "Fitting consult required physically"}</p>
                    </div>
                  </div>

                  <div className="text-xs space-y-1 bg-royal-950 p-3 rounded-lg border border-gold-600/10">
                    <p className="font-bold text-white uppercase text-[10px] text-gold-400">Custom Style Options</p>
                    <p>Neck Cut Style: **{selectedBooking.stylePreferences?.neckStyle}**</p>
                    <p>Hand Sleeve Pattern: **{selectedBooking.stylePreferences?.handStyle}**</p>
                    <p>Lining Fabric Needed: **{selectedBooking.stylePreferences?.linings ? "Yes" : "No"}**</p>
                    <p>Heavy Embroidery: **{selectedBooking.stylePreferences?.embroidery ? "Yes" : "No"}**</p>
                    <p>Handcrafted Aari Work: **{selectedBooking.stylePreferences?.aariWork ? "Yes" : "No"}**</p>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => setSelectedBooking(null)}
                      className="bg-gold-500 hover:bg-gold-400 text-royal-950 font-sans font-bold text-xs uppercase tracking-wider py-2 px-4 rounded shadow"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Storefront Showcase Catalog updates */}
        {activeTab === "gallery" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            {/* Left form column to add item */}
            <div className="lg:col-span-5 bg-royal-900/60 border border-gold-500/20 p-6 rounded-2xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-gold-300 border-b border-gold-600/10 pb-2">
                Add Showcase Design
              </h3>
              
              <form onSubmit={handleAddGalleryItem} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Design Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none focus:border-gold-400"
                    placeholder="e.g., Traditional Temple Aari Work"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-gray-400 font-bold">Apparel Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none"
                    >
                      <option value="Sudi">Sudi (Churidar)</option>
                      <option value="Normal Blouse">Normal Blouse</option>
                      <option value="Lining Blouse">Lining Blouse</option>
                      <option value="Aari Work Blouse">Aari Work Blouse</option>
                      <option value="Embroidered Blouse">Embroidered Blouse</option>
                      <option value="School Uniform">School Uniform</option>
                      <option value="Coat">Coat</option>
                      <option value="Skirt">Skirt</option>
                      <option value="Neck/Hand Designs">Neck/Hand Designs</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-gray-400 font-bold">Stitch Cost (₹)</label>
                    <input
                      type="number"
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Design Photo / Image Link</label>
                  <input
                    type="text"
                    required
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none focus:border-gold-400"
                    placeholder="Provide image link"
                  />
                  <div className="flex gap-2 pt-1 font-mono text-[9px] text-gray-500">
                    <button
                      type="button"
                      onClick={() => setNewImageUrl("/src/assets/images/sudi_churidar_1782364241529.jpg")}
                      className="underline text-gold-400/80"
                    >
                      Use generated Sudi
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewImageUrl("/src/assets/images/aari_work_blouse_1782364259507.jpg")}
                      className="underline text-gold-400/80"
                    >
                      Aari Work Blouse
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewImageUrl("/src/assets/images/embroidered_blouse_1782364275988.jpg")}
                      className="underline text-gold-400/80"
                    >
                      Embroidered Blouse
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Showcase tags (Comma separated)</label>
                  <input
                    type="text"
                    value={newTagsString}
                    onChange={(e) => setNewTagsString(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none"
                    placeholder="bridal, silk, intricate, kundan"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Design Description</label>
                  <textarea
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    rows={3}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none focus:border-gold-400"
                    placeholder="Brief details about the fitting pattern or specific beads used..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-400 text-royal-950 font-sans font-bold uppercase tracking-wider py-2.5 rounded-lg border border-gold-300/30 transition-all shadow"
                >
                  Publish to storefront
                </button>
              </form>
            </div>

            {/* Right showcase gallery elements with deletion capability */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-serif text-xl font-bold text-gold-200">Current Shop Catalog ({gallery.length})</h3>
              
              <div className="grid grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
                {gallery.map((item) => (
                  <div key={item.id} className="bg-royal-900/40 border border-gold-600/10 p-3 rounded-xl flex items-center gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-14 h-14 object-cover rounded-lg border border-gold-500/20"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-white text-xs truncate">{item.title}</h4>
                      <p className="text-[10px] text-gray-400">{item.category}</p>
                      <p className="text-[10px] text-gold-300 font-bold">₹{item.price}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteGalleryItem(item.id)}
                      className="text-red-400 hover:text-red-300 p-2 rounded-full hover:bg-red-500/10"
                      title="Delete design"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Simulated Automated Email log outbox */}
        {activeTab === "emails" && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center border-b border-gold-600/15 pb-2">
              <h3 className="font-serif text-xl font-bold text-gold-200">Email Outbox logs (Simulated Dispatch)</h3>
              <button
                onClick={fetchEmails}
                className="text-gold-300 text-xs font-semibold hover:underline"
              >
                Refresh Logs
              </button>
            </div>

            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              These are authentic, server-side generated transactional emails created whenever bookings are saved, approved, or completed. In production, these hook into nodemailer to notify clients automatically.
            </p>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {emails.length === 0 ? (
                <p className="text-center py-12 text-gray-400 italic font-sans bg-royal-950 border border-gold-600/10 rounded-xl">
                  No automated email alerts triggered yet. Complete a booking or change status to test!
                </p>
              ) : (
                emails.map((log) => (
                  <div key={log.id} className="bg-royal-900/50 border border-gold-600/15 p-5 rounded-xl space-y-3 font-sans">
                    <div className="flex flex-col sm:flex-row justify-between border-b border-gold-600/10 pb-2 text-[11px] text-gray-400 gap-1.5">
                      <p>
                        Recipient Client: <strong className="text-white font-semibold">{log.recipient}</strong>
                      </p>
                      <p>
                        Trigger Reference: <strong className="text-gold-300">{log.bookingId}</strong>
                      </p>
                      <p className="text-[10px]">
                        Dispatched: {new Date(log.sentAt).toLocaleTimeString()} ({new Date(log.sentAt).toLocaleDateString()})
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span className="text-gold-400">Subject:</span>
                        <span>{log.subject}</span>
                      </p>
                    </div>

                    <div className="bg-royal-950 p-4 rounded-lg border border-gold-600/10 font-mono text-[10px] text-gray-300 leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto shadow-inner">
                      {log.content}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Gemini AI Stylist */}
        {activeTab === "ai" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            {/* Left controller */}
            <div className="lg:col-span-5 bg-royal-900/60 border border-gold-500/20 p-6 rounded-2xl space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-[10px] text-gold-300 font-sans tracking-widest uppercase">
                <Sparkles size={11} className="text-gold-400 animate-pulse" />
                <span>Gemini 3.5 AI Stylist Engine</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-white leading-tight">
                Design Custom Style Blueprints
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Empower your boutique consulting! Select styling variables below, and let the server-side Gemini AI design neck cuts, sleeve fittings, and outline recommended pricing benchmarks based on Geetha's tailor rates.
              </p>

              <div className="space-y-3 text-xs font-sans">
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Occasion / Function</label>
                  <input
                    type="text"
                    value={aiOccasion}
                    onChange={(e) => setAiOccasion(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                    placeholder="e.g. Traditional wedding, Diwali festival"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Fabric Material Supplied</label>
                  <input
                    type="text"
                    value={aiFabric}
                    onChange={(e) => setAiFabric(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                    placeholder="e.g. Brocade Silk, Combed Cotton"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Apparel Category</label>
                  <select
                    value={aiCategory}
                    onChange={(e) => setAiCategory(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none"
                  >
                    <option value="Sudi (Churidar Set)">Sudi (Churidar Set)</option>
                    <option value="Aari Work Blouse">Aari Work Blouse</option>
                    <option value="Embroidered Blouse">Embroidered Blouse</option>
                    <option value="Ladies Coat / Suit">Ladies Coat / Suit</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Specific client desires / body guidelines</label>
                  <textarea
                    value={aiPrefs}
                    onChange={(e) => setAiPrefs(e.target.value)}
                    rows={3}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2 outline-none focus:border-gold-400"
                    placeholder="e.g. client is tall and slender, prefers boat neck with beads..."
                  />
                </div>

                <button
                  type="button"
                  onClick={generateAIStyling}
                  disabled={aiLoading}
                  className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-royal-950 font-sans font-extrabold uppercase tracking-widest py-3 rounded-lg border border-gold-300/40 shadow shadow-gold-500/10 flex items-center justify-center gap-1.5 disabled:opacity-50 transition-all"
                >
                  <Sparkles size={14} className="stroke-[2.5]" />
                  <span>{aiLoading ? "Generating AI Style..." : "Create Style Blueprint"}</span>
                </button>
              </div>
            </div>

            {/* Right result */}
            <div className="lg:col-span-7 bg-[#050e1d] border border-gold-600/25 p-6 rounded-2xl min-h-[450px] flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-lg font-bold text-gold-300 border-b border-gold-600/10 pb-2 flex items-center gap-2">
                  <Sparkles className="text-gold-400 animate-spin" size={16} />
                  <span>Interactive Style Advice Result</span>
                </h4>

                {aiStylingResult ? (
                  <div className="text-xs text-gray-300 leading-relaxed font-sans whitespace-pre-wrap max-h-[500px] overflow-y-auto mt-4 space-y-4">
                    {/* Render style tips */}
                    {aiStylingResult}
                  </div>
                ) : (
                  <div className="py-20 text-center text-gray-500 italic font-sans flex flex-col items-center gap-2">
                    <HelpCircle size={30} className="text-gold-500/50" />
                    <p>Enter the client parameters and click "Create Style Blueprint" to see the royal fashion styling outputs.</p>
                  </div>
                )}
              </div>

              <div className="bg-gold-500/10 border border-gold-400/30 p-3.5 rounded-xl text-[10px] text-gray-400 font-sans mt-4">
                This feature uses **Gemini 3.5 Flash** server-side APIs to synthesize creative fashion advice instantly based on Tamil Nadu traditional styles and custom pricing parameters.
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
