import React, { useState, useEffect } from "react";
import { Star, MessageSquare, Plus, User, MapPin, CheckCircle, Sparkles } from "lucide-react";
import { Review } from "../types";

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states to add review
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [serviceReceived, setServiceReceived] = useState("Sudi (Churidar)");
  const [location, setLocation] = useState("Karur");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch("/api/reviews");
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (err) {
      console.error("Failed to load reviews from full-stack server.", err);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !comment) {
      alert("Please fill in your name and review comments.");
      return;
    }

    const payload = {
      customerName,
      rating,
      comment,
      serviceReceived,
      location,
    };

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setSubmitted(true);
        fetchReviews(); // Refresh list
        // Reset form
        setCustomerName("");
        setComment("");
        setRating(5);
        setServiceReceived("Sudi (Churidar)");
        setLocation("Karur");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit review.");
    }
  };

  return (
    <div className="bg-[#0a1830] text-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-gold-900/40 border border-gold-600/30 px-3 py-1 rounded-full text-xs text-gold-300 font-sans tracking-widest uppercase">
            <MessageSquare size={13} className="text-gold-400" />
            <span>Customer Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">
            Loved By <span className="text-gold-300">Stitching Clients</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-400 max-w-2xl mx-auto">
            Read actual verified reviews from clients across Karur, Tamil Nadu. We take great pride in delivering perfect fittings, flawless Aari work, and on-time service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Testimonial Cards List */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-gold-200 border-b border-gold-600/20 pb-2 flex items-center gap-2">
              <Sparkles size={18} className="text-gold-400" />
              <span>Verified Client Reviews</span>
            </h3>

            {loading ? (
              <p className="py-10 text-center text-gold-300 animate-pulse">Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <p className="py-10 text-center text-gray-400 italic">No reviews found.</p>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-royal-900/40 border border-gold-600/15 p-5 rounded-xl space-y-3 shadow transition-colors hover:border-gold-500/40"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-center gap-2.5">
                        <div className="bg-gold-500/10 border border-gold-400 p-2 rounded-full text-gold-400">
                          <User size={16} />
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-white text-base flex items-center gap-1.5">
                            <span>{review.customerName}</span>
                            {review.verified && (
                              <CheckCircle size={13} className="text-green-500 fill-green-950 stroke-[3]" title="Verified Client" />
                            )}
                          </h4>
                          <p className="text-[10px] text-gray-400 flex items-center gap-1">
                            <MapPin size={10} className="text-gold-500" />
                            <span>{review.location}</span>
                            <span>•</span>
                            <span>{review.date}</span>
                          </p>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            size={12}
                            className={idx < review.rating ? "text-gold-400 fill-gold-400" : "text-gray-600"}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed font-sans italic">
                      "{review.comment}"
                    </p>

                    <div className="text-[10px] font-sans text-gold-300 uppercase tracking-widest bg-royal-950/60 inline-block px-2.5 py-1 rounded border border-gold-600/10">
                      Stitched: {review.serviceReceived}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Write a Review Form */}
          <div className="lg:col-span-5 bg-royal-900/60 border border-gold-500/30 p-6 rounded-2xl shadow-xl space-y-5">
            <h3 className="font-serif text-2xl font-bold text-white border-b border-gold-600/20 pb-2">
              Share Your Experience
            </h3>

            {submitted ? (
              <div className="bg-green-900/20 border border-green-500/40 p-6 rounded-xl text-center space-y-3">
                <CheckCircle className="text-green-500 mx-auto" size={40} />
                <h4 className="font-serif text-lg font-bold text-white">Review Submitted!</h4>
                <p className="text-xs text-gray-300 font-sans leading-relaxed">
                  Thank you so much for your kind words! Your support helps GEETHA D and the Geetha Tailor Shop boutique grow.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-gold-500 hover:bg-gold-400 text-royal-950 font-sans font-bold text-xs uppercase tracking-wider px-4 py-2 rounded shadow"
                >
                  Write Another Review
                </button>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Your Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none focus:border-gold-400"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-gray-400 font-bold">Location</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none"
                      placeholder="e.g. Karur"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-gray-400 font-bold">Stitching Received</label>
                    <select
                      value={serviceReceived}
                      onChange={(e) => setServiceReceived(e.target.value)}
                      className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none"
                    >
                      <option value="Sudi (Churidar)">Sudi (Churidar)</option>
                      <option value="Normal Blouse">Normal Blouse</option>
                      <option value="Lining Blouse">Lining Blouse</option>
                      <option value="Aari Work Blouse">Aari Work Blouse</option>
                      <option value="Embroidered Blouse">Embroidered Blouse</option>
                      <option value="School Uniform">School Uniform</option>
                      <option value="Coat / Suit">Coat / Suit</option>
                      <option value="Skirt">Skirt</option>
                    </select>
                  </div>
                </div>

                {/* Rating selection */}
                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Rating</label>
                  <div className="flex gap-1.5 items-center bg-royal-950 p-2 rounded border border-gold-600/10">
                    {[1, 2, 3, 4, 5].map((starNum) => (
                      <button
                        key={starNum}
                        type="button"
                        onClick={() => setRating(starNum)}
                        className="text-gray-400 hover:scale-110 transition-transform"
                      >
                        <Star
                          size={18}
                          className={starNum <= rating ? "text-gold-400 fill-gold-400" : "text-gray-600"}
                        />
                      </button>
                    ))}
                    <span className="text-gray-300 ml-3 font-semibold text-[11px] font-sans">
                      {rating === 5 ? "Royal Perfect (5/5)" : `${rating}/5 Stars`}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-gray-400 font-bold">Review Comment</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    className="w-full bg-royal-950 text-white border border-gold-600/20 rounded p-2.5 outline-none focus:border-gold-400"
                    placeholder="Tell other customers about the fittings, the neck design details, and how Geetha stitched your garment..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-royal-950 font-sans font-extrabold text-xs uppercase tracking-wider py-3 rounded-lg border border-gold-300/40 transition-transform active:scale-95 shadow shadow-gold-500/10"
                >
                  Submit verified review
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
