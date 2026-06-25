export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  category: string;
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

export interface GalleryItem {
  id: string;
  title: string;
  category: "Sudi" | "Normal Blouse" | "Lining Blouse" | "Aari Work Blouse" | "Embroidered Blouse" | "School Uniform" | "Coat" | "Skirt" | "Neck/Hand Designs";
  imageUrl: string;
  price: number;
  description: string;
  tags: string[];
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  serviceReceived: string;
  location: string;
  date: string;
  verified: boolean;
}

export interface EmailLog {
  id: string;
  bookingId: string;
  recipient: string;
  subject: string;
  content: string;
  sentAt: string;
}
