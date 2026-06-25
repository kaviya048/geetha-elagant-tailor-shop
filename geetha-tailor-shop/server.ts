import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

// Middleware
app.use(express.json());

// Initialize Gemini API
const hasGeminiKey = !!process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (hasGeminiKey) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Interfaces
interface Booking {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  category: string; // Sudi, Blouse, etc.
  date: string;
  timeSlot: string;
  status: "Pending" | "Approved" | "Completed" | "Cancelled";
  measurements: {
    chest?: string;
    waist?: string;
    hip?: string;
    length?: string;
    shoulder?: string;
    sleeve?: string;
    neckFront?: string;
    neckBack?: string;
    customNote?: string;
  };
  stylePreferences: {
    neckStyle?: string;
    handStyle?: string;
    linings?: boolean;
    embroidery?: boolean;
    aariWork?: boolean;
    specialInstructions?: string;
  };
  billAmount: number;
  createdAt: string;
}

interface GalleryItem {
  id: string;
  title: string;
  category: "Sudi" | "Normal Blouse" | "Lining Blouse" | "Aari Work Blouse" | "Embroidered Blouse" | "School Uniform" | "Coat" | "Skirt" | "Neck/Hand Designs";
  imageUrl: string;
  price: number;
  description: string;
  tags: string[];
}

interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  serviceReceived: string;
  location: string;
  date: string;
  verified: boolean;
}

interface EmailLog {
  id: string;
  bookingId: string;
  recipient: string;
  subject: string;
  content: string;
  sentAt: string;
}

interface Database {
  bookings: Booking[];
  gallery: GalleryItem[];
  reviews: Review[];
  emails: EmailLog[];
}

// Seed Data
const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Royal Anarkali Sudi Set",
    category: "Sudi",
    imageUrl: "/src/assets/images/sudi_churidar_1782364241529.jpg",
    price: 500,
    description: "Premium custom-stitched royal Anarkali Salwar suit with exquisite hand detailing on the neckline and comfortable churidar pants.",
    tags: ["Anarkali", "Churidar", "Premium Fit", "Embroidery"]
  },
  {
    id: "g2",
    title: "Intricate Peacock Aari Work Blouse",
    category: "Aari Work Blouse",
    imageUrl: "/src/assets/images/aari_work_blouse_1782364259507.jpg",
    price: 1500,
    description: "Bridal masterpiece featuring rich peacock hand embroidery, gold zardozi work, and delicate bead tassels. Perfect for grand occasions.",
    tags: ["Bridal", "Aari Work", "Handcrafted", "Gold Zardozi"]
  },
  {
    id: "g3",
    title: "Velvet Floral Embroidered Blouse",
    category: "Embroidered Blouse",
    imageUrl: "/src/assets/images/embroidered_blouse_1782364275988.jpg",
    price: 800,
    description: "Luxurious velvet blouse tailored with a modern sweetheart neck and detailed floral heavy embroidery on the sleeves.",
    tags: ["Velvet", "Floral Embroidery", "Sweetheart Neck", "Sleeve Design"]
  },
  {
    id: "g4",
    title: "Neckline & Sleeve Catalog Showcase",
    category: "Neck/Hand Designs",
    imageUrl: "/src/assets/images/neck_hand_designs_1782364291119.jpg",
    price: 100,
    description: "Explore our signature designer neck cuts (boat neck, deep pot neck, high collar) and creative hand sleeve styling accents.",
    tags: ["Neck Styles", "Sleeve Patterns", "Designer Accents", "Inspiration"]
  },
  {
    id: "g5",
    title: "Premium Lining Cotton Saree Blouse",
    category: "Lining Blouse",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    price: 250,
    description: "Perfect everyday saree blouse tailored with rich high-grade cotton lining, seamless princess cut padding, and elegant piping finish.",
    tags: ["Cotton Lining", "Princess Cut", "Perfect Fitting", "Seamless"]
  },
  {
    id: "g6",
    title: "Classic Cotton Sudi (Churidar) Set",
    category: "Sudi",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
    price: 500,
    description: "Elegant daily wear cotton churidar suit stitched with fine finishing, elegant front neck button trim, and comfortable matching pants.",
    tags: ["Daily Wear", "Pure Cotton", "Simple Fitting", "Comfortable"]
  },
  {
    id: "g7",
    title: "School Blazer & Uniform Skirt Set",
    category: "School Uniform",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800",
    price: 600,
    description: "Durable school uniform set comprising a neat pleated check skirt, double-stitched shirt, and well-tailored navy blazer.",
    tags: ["School Uniform", "Pleated Skirt", "Heavy Stitching", "Durable Fabric"]
  },
  {
    id: "g8",
    title: "Royal Double-Breasted Velvet Coat",
    category: "Coat",
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
    price: 1200,
    description: "Magnificent tailored royal winter coat for ladies with padded shoulders, golden ornamental button accents, and tailored lining.",
    tags: ["Ladies Coat", "Velvet Jacket", "Padded Shoulders", "Warm & Elegant"]
  },
  {
    id: "g9",
    title: "Elegance Flowing Umbrella Skirt",
    category: "Skirt",
    imageUrl: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=800",
    price: 400,
    description: "Flaring long umbrella style skirt with elegant waist ties, hidden side zippers, and beautifully heavy stitched hem outline.",
    tags: ["Long Skirt", "Umbrella Flare", "Custom Waistline", "Heavy Hemming"]
  }
];

const DEFAULT_REVIEWS: Review[] = [
  {
    id: "r1",
    customerName: "Karthika Ramasamy",
    rating: 5,
    comment: "Elegance Stitches is absolutely top-notch! The peacock Aari work on my wedding blouse was incredibly detailed and royal. Got endless compliments on my big day in Karur! Thank you Geetha!",
    serviceReceived: "Aari Work Blouse",
    location: "Karur",
    date: "2026-06-12",
    verified: true
  },
  {
    id: "r2",
    customerName: "Priya Dharshini",
    rating: 5,
    comment: "The Sudi stitching here is perfect. The fit is highly accurate and snug. I ordered a lining blouse and 2 sets of Churidars, both were finished perfectly and on time. Highly recommend Geetha's work!",
    serviceReceived: "Sudi (Churidar)",
    location: "Koyampalli, Karur",
    date: "2026-06-20",
    verified: true
  },
  {
    id: "r3",
    customerName: "Ananya Krishnan",
    rating: 5,
    comment: "Excellent custom school uniforms and velvet coats. Stitched uniforms for both my daughters. The stitching quality is strong and will easily survive school playground days! Very reasonable prices.",
    serviceReceived: "School Uniform",
    location: "Tamil Nadu",
    date: "2026-06-18",
    verified: true
  },
  {
    id: "r4",
    customerName: "Deepika S",
    rating: 4,
    comment: "Excellent range of designer necklines and sleeve options. The sweetheart neck embroidery blouse fits like a glove. Geetha listens to specifications patiently and gives great suggestions.",
    serviceReceived: "Embroidered Blouse",
    location: "Karur",
    date: "2026-06-22",
    verified: true
  }
];

const DEFAULT_BOOKINGS: Booking[] = [
  {
    id: "B-1001",
    customerName: "Janani Velusamy",
    phone: "9876543210",
    email: "janani.v@gmail.com",
    category: "Aari Work Blouse",
    date: "2026-06-28",
    timeSlot: "11:00 AM - 12:30 PM",
    status: "Approved",
    measurements: {
      chest: "34",
      waist: "28",
      length: "14",
      shoulder: "14",
      sleeve: "10.5",
      neckFront: "7",
      neckBack: "9.5",
      customNote: "Keep deep pot back neck pattern with golden beads lining."
    },
    stylePreferences: {
      neckStyle: "Deep Pot Neck",
      handStyle: "Elbow Length Sleeves",
      linings: true,
      aariWork: true,
      specialInstructions: "Use fine silk fabric supplied. Kundan stone embellishments needed."
    },
    billAmount: 1500,
    createdAt: "2026-06-23T14:30:00.000Z"
  },
  {
    id: "B-1002",
    customerName: "Meenakshi Sundaram",
    phone: "9123456789",
    email: "meenakshi@yahoo.com",
    category: "Sudi",
    date: "2026-06-30",
    timeSlot: "03:00 PM - 04:30 PM",
    status: "Pending",
    measurements: {
      chest: "36",
      waist: "32",
      hip: "40",
      length: "42",
      shoulder: "15",
      sleeve: "16",
      neckFront: "6.5",
      neckBack: "6",
      customNote: "Churidar pant bottom, simple neck line."
    },
    stylePreferences: {
      neckStyle: "U-Neck",
      handStyle: "3/4 Sleeves",
      linings: false,
      specialInstructions: "Elegant daily wear cotton churidar."
    },
    billAmount: 500,
    createdAt: "2026-06-24T09:15:00.000Z"
  }
];

// Load Database
function loadDB(): Database {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch (error) {
    console.error("Error reading database file, resetting to defaults", error);
  }

  // Save default DB if not present
  const db: Database = {
    bookings: DEFAULT_BOOKINGS,
    gallery: DEFAULT_GALLERY,
    reviews: DEFAULT_REVIEWS,
    emails: []
  };
  saveDB(db);
  return db;
}

// Save Database
function saveDB(db: Database) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (error) {
    console.error("Error saving database file", error);
  }
}

// Helper to simulate sending automatic email notifications and logging them
function triggerAutomatedEmail(booking: Booking, type: "confirmed" | "status_update" | "completed") {
  const db = loadDB();
  const emailLogId = `E-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  
  let subject = "";
  let content = "";

  const formattedMeasurements = Object.entries(booking.measurements)
    .filter(([_, val]) => !!val)
    .map(([key, val]) => `  - ${key.charAt(0).toUpperCase() + key.slice(1)}: ${val} inches`)
    .join("\n");

  const formattedStyles = `  - Category: ${booking.category}\n  - Neck Pattern: ${booking.stylePreferences.neckStyle || "Standard"}\n  - Sleeve Style: ${booking.stylePreferences.handStyle || "Standard"}\n  - Lining Blouse: ${booking.stylePreferences.linings ? "Yes" : "No"}\n  - Aari Work: ${booking.stylePreferences.aariWork ? "Yes" : "No"}`;

  if (type === "confirmed") {
    subject = `👑 Booking Confirmed: Your Order ${booking.id} at Elegance Stitches`;
    content = `Dear ${booking.customerName},

Greetings from Elegance Stitches, Karur! 

We are absolutely thrilled to confirm your booking for customized tailoring service. Geetha D and our team of artisan tailors will craft your outfit with precision and royal perfection.

✨ APPOINTMENT DETAILS:
- Order Reference: ${booking.id}
- Scheduled Date: ${booking.date}
- Preferred Time Slot: ${booking.timeSlot}
- Outfit Selected: ${booking.category}
- Custom Estimated Price: ₹${booking.billAmount}

👗 DESIGN & STYLING PREFERENCES:
${formattedStyles}

📏 RECORDED MEASUREMENTS:
${formattedMeasurements || "  - Custom fitting requested at physical outlet"}

💳 UPI PAYMENT INFO:
For booking confirmations or advance deposits, please pay via UPI to our contact number: 9159460780 (Google Pay, PhonePe, Paytm). 
UPI ID: 9159460780@ybl
Beneficiary Name: GEETHA D (Elegance Stitches)

📞 CONTACT US:
If you need to make changes to your fittings, measurements, or styles, please contact us at:
- Mobile: +91 9159460780
- Email: kaviya.d2004@gmail.com
- Boutique Address: 2/8 East Kudi Street, Koyampalli, Karur-639114, Tamil Nadu

Stitched with love, designed with passion. We look forward to dressing you in perfection.

Warmest Regards,
Geetha D
Founder & Master Stylist, Elegance Stitches`;
  } else if (type === "status_update") {
    subject = `✨ Order Status Update: Your Custom Design ${booking.id} is ${booking.status}`;
    content = `Dear ${booking.customerName},

Your custom tailoring order at Elegance Stitches, Karur, has been updated!

👑 STATUS UPDATE:
- Order ID: ${booking.id}
- Item: ${booking.category}
- New Status: ${booking.status}

Our master artisan is currently working diligently to ensure that your garment reflects the exquisite premium look and pristine fitting that Elegance Stitches is celebrated for.

If you have any last-minute lining or pattern modifications, feel free to reach out directly at 9159460780.

Thank you for choosing Elegance Stitches!

Warmest Regards,
The Elegance Stitches Team
Karur, Tamil Nadu
+91 9159460780 | kaviya.d2004@gmail.com`;
  } else if (type === "completed") {
    subject = `👑 Outfit Ready: Your Custom Royal Attire ${booking.id} is Stitched & Ready!`;
    content = `Dear ${booking.customerName},

Great news! Your magnificent custom attire (${booking.category}) has been stitched, ironed, and is now ready for pick-up/delivery.

✨ ORDER SUMMARY:
- Order ID: ${booking.id}
- Final Stitching Bill: ₹${booking.billAmount}
- Boutique Location: 2/8 East Kudi Street, Koyampalli, Karur-639114, Tamil Nadu

💳 QUICK UPI PAYMENTS:
You can complete the payment of ₹${booking.billAmount} via Google Pay, PhonePe, or Paytm to our contact number: 9159460780.
UPI Address: 9159460780@ybl

Please drop by at your scheduled convenience or contact Geetha D at 9159460780 to coordinate home delivery. We can't wait for you to try on your perfect royal fit!

Warmest Regards,
Geetha D
Elegance Stitches
Karur, Tamil Nadu`;
  }

  const logEntry: EmailLog = {
    id: emailLogId,
    bookingId: booking.id,
    recipient: booking.email,
    subject,
    content,
    sentAt: new Date().toISOString()
  };

  db.emails.unshift(logEntry);
  saveDB(db);

  // Send copy to admin too
  const adminLogId = `E-ADMIN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const adminLog: EmailLog = {
    id: adminLogId,
    bookingId: booking.id,
    recipient: "kaviya.d2004@gmail.com",
    subject: `[Admin Copy] ${subject}`,
    content: `--- COPY OF CUSTOMER NOTIFICATION ---\nSent to: ${booking.email}\n\n${content}`,
    sentAt: new Date().toISOString()
  };
  
  db.emails.unshift(adminLog);
  saveDB(db);
  
  console.log(`[AUTOMATED EMAIL SENT] To: ${booking.email} | Subject: ${subject}`);
}

// REST API Routes

// Bookings
app.get("/api/bookings", (req, res) => {
  const db = loadDB();
  res.json(db.bookings);
});

app.post("/api/bookings", (req, res) => {
  const db = loadDB();
  const body = req.body;

  const newId = `B-${1000 + db.bookings.length + 1}`;
  
  // Calculate standard price based on category and selections
  let finalPrice = 150; // Normal Blouse
  if (body.category === "Sudi") finalPrice = 500;
  else if (body.category === "Lining Blouse") finalPrice = 250;
  else if (body.category === "Aari Work Blouse") finalPrice = 1500;
  else if (body.category === "Embroidered Blouse") finalPrice = 800;
  else if (body.category === "School Uniform") finalPrice = 600;
  else if (body.category === "Coat") finalPrice = 1200;
  else if (body.category === "Skirt") finalPrice = 400;
  else if (body.category === "Neck/Hand Designs") finalPrice = 100;

  // Add add-ons
  if (body.stylePreferences?.aariWork) finalPrice += 1000;
  if (body.stylePreferences?.embroidery) finalPrice += 500;
  if (body.stylePreferences?.linings) finalPrice += 100;

  const newBooking: Booking = {
    id: newId,
    customerName: body.customerName,
    phone: body.phone,
    email: body.email,
    category: body.category,
    date: body.date,
    timeSlot: body.timeSlot,
    status: "Pending",
    measurements: body.measurements || {},
    stylePreferences: body.stylePreferences || {},
    billAmount: body.billAmount || finalPrice,
    createdAt: new Date().toISOString(),
  };

  db.bookings.unshift(newBooking);
  saveDB(db);

  // Trigger automated email confirmation!
  triggerAutomatedEmail(newBooking, "confirmed");

  res.status(201).json(newBooking);
});

app.put("/api/bookings/:id", (req, res) => {
  const db = loadDB();
  const { id } = req.params;
  const body = req.body;

  const idx = db.bookings.findIndex((b) => b.id === id);
  if (idx !== -1) {
    const oldStatus = db.bookings[idx].status;
    db.bookings[idx] = {
      ...db.bookings[idx],
      ...body,
    };
    saveDB(db);

    const updatedBooking = db.bookings[idx];
    // Trigger automated email if status changed
    if (body.status && body.status !== oldStatus) {
      if (body.status === "Completed") {
        triggerAutomatedEmail(updatedBooking, "completed");
      } else {
        triggerAutomatedEmail(updatedBooking, "status_update");
      }
    }

    res.json(db.bookings[idx]);
  } else {
    res.status(404).json({ error: "Booking not found" });
  }
});

// Gallery Designs
app.get("/api/gallery", (req, res) => {
  const db = loadDB();
  res.json(db.gallery);
});

app.post("/api/gallery", (req, res) => {
  const db = loadDB();
  const body = req.body;

  const newDesign: GalleryItem = {
    id: `g-${Date.now()}`,
    title: body.title,
    category: body.category,
    imageUrl: body.imageUrl || "https://picsum.photos/seed/tailor/800/600",
    price: body.price || 0,
    description: body.description || "",
    tags: body.tags || [],
  };

  db.gallery.unshift(newDesign);
  saveDB(db);

  res.status(201).json(newDesign);
});

app.delete("/api/gallery/:id", (req, res) => {
  const db = loadDB();
  const { id } = req.params;

  const filtered = db.gallery.filter((g) => g.id !== id);
  if (filtered.length !== db.gallery.length) {
    db.gallery = filtered;
    saveDB(db);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Gallery item not found" });
  }
});

// Reviews / Testimonials
app.get("/api/reviews", (req, res) => {
  const db = loadDB();
  res.json(db.reviews);
});

app.post("/api/reviews", (req, res) => {
  const db = loadDB();
  const body = req.body;

  const newReview: Review = {
    id: `r-${Date.now()}`,
    customerName: body.customerName,
    rating: body.rating || 5,
    comment: body.comment || "",
    serviceReceived: body.serviceReceived || "General Stitching",
    location: body.location || "Karur",
    date: new Date().toISOString().split("T")[0],
    verified: true,
  };

  db.reviews.unshift(newReview);
  saveDB(db);

  res.status(201).json(newReview);
});

// Email Logs list (for Admin to view simulated automated notifications)
app.get("/api/emails", (req, res) => {
  const db = loadDB();
  res.json(db.emails);
});

// Gemini AI Stylist Recommendation
app.post("/api/ai/styling", async (req, res) => {
  if (!ai) {
    return res.json({
      recommendation: `👑 **Elegance Stitches Designer Recommendation (AI Offline Mode)**

For a premium tailored look:
- **Material Choice**: We recommend high-grade Raw Silk or Banarasi Cotton for bridal wear, and pure combed Cotton for daily comfort.
- **Neckline Styling**: A delicate **Boat Neck** or refined **Sweetheart neck** with floral zardozi accents will highlight your posture beautifully.
- **Sleeve Styling**: Sleek **Elbow length sleeves** with gold zardozi piping or a stylish scallop cut.
- **Estimated Price**: ₹500 - ₹1,500 based on the custom embroidery work.

*Please supply process.env.GEMINI_API_KEY in secrets to activate real-time Gemini custom intelligence!*`
    });
  }

  try {
    const { occasion, fabricType, category, preferences } = req.body;

    const prompt = `You are the chief royal fashion stylist for "Elegance Stitches", a highly sophisticated, premium ladies bespoke tailor shop in Karur, Tamil Nadu.
A client has requested custom styling advice:
- Occasion: ${occasion || "General boutique wear"}
- Fabric Material: ${fabricType || "Silk / Cotton blend"}
- Outfit Category: ${category || "Indian Blouse or Churidar Set"}
- Style Preferences: ${preferences || "Elegant, neat embroidery and custom fit"}

Provide a highly professional, royal, and appealing style recommendation detailing:
1. Recommended Neckline options (with aesthetic justification)
2. Sleeve patterns (with custom lengths)
3. Border and stitching details (such as Zardozi, Aari Work, piping, lining)
4. Recommended pricing structure for this work (matching Elegance Stitches prices: Churidar stitching is ₹500, normal blouse ₹150, lining blouse ₹250, Aari work is ₹1500, embroidered blouse is ₹800)
5. A cute tailor slogan specifically chosen or crafted for this style.

Please write in a sophisticated, welcoming, and luxury fashion expert tone using elegant markdown format. Do not mention that you are an AI model; write strictly as "Elegance Stitches Royal Stylist".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ recommendation: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: "Failed to generate AI styling tips." });
  }
});

// Setup Vite Dev / Production Middlewares
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SERVER] Elegance Stitches server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
