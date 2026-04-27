// Dummy data for the B2B marketplace. Mirrors a future REST API shape.

export type Category = { id: string; name: string; icon: string; count: number };
export type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  unit: string;
  moq: number; // minimum order qty
  categoryId: string;
  sellerId: string;
  location: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
};
export type Seller = {
  id: string;
  name: string;
  logo: string;
  location: string;
  verified: boolean;
  yearsActive: number;
  rating: number;
  responseRate: number;
  about: string;
  productIds: string[];
};
export type Lead = {
  id: string;
  productId: string;
  buyerName: string;
  buyerCompany: string;
  qty: number;
  message: string;
  status: "new" | "responded" | "closed";
  createdAt: string;
};
export type User = {
  id: string;
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin";
  company?: string;
};

export const categories: Category[] = [
  { id: "industrial", name: "Industrial Machinery", icon: "Factory", count: 12480 },
  { id: "electronics", name: "Electronics & Electrical", icon: "Cpu", count: 9820 },
  { id: "building", name: "Building & Construction", icon: "HardHat", count: 7650 },
  { id: "apparel", name: "Apparel & Fashion", icon: "Shirt", count: 15230 },
  { id: "food", name: "Food & Beverages", icon: "Utensils", count: 5430 },
  { id: "medical", name: "Medical & Pharma", icon: "Stethoscope", count: 3210 },
  { id: "agriculture", name: "Agriculture", icon: "Wheat", count: 4670 },
  { id: "chemicals", name: "Chemicals", icon: "FlaskConical", count: 2890 },
];

const img = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=600&q=70`;

export const sellers: Seller[] = [
  {
    id: "s1",
    name: "Shakti Industrial Works",
    logo: img("photo-1560179707-f14e90ef3623"),
    location: "Mumbai, Maharashtra",
    verified: true,
    yearsActive: 14,
    rating: 4.7,
    responseRate: 96,
    about: "Leading manufacturer of industrial CNC machines and precision tools serving 30+ countries.",
    productIds: ["p1", "p4", "p7"],
  },
  {
    id: "s2",
    name: "Bharat Electronics Hub",
    logo: img("photo-1518770660439-4636190af475"),
    location: "Bengaluru, Karnataka",
    verified: true,
    yearsActive: 8,
    rating: 4.5,
    responseRate: 89,
    about: "Trusted supplier of PCB assemblies, sensors and IoT modules for OEMs.",
    productIds: ["p2", "p5"],
  },
  {
    id: "s3",
    name: "Krishna Textiles",
    logo: img("photo-1558769132-cb1aea458c5e"),
    location: "Surat, Gujarat",
    verified: false,
    yearsActive: 22,
    rating: 4.3,
    responseRate: 78,
    about: "Bulk fabric, cotton, and ready-made garment exporter since 2002.",
    productIds: ["p3", "p6", "p8"],
  },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "CNC Vertical Milling Machine VMC-650",
    description: "High-precision 3-axis CNC milling machine with Fanuc controller, 10000 rpm spindle, and rigid cast-iron frame for heavy industrial use.",
    image: img("photo-1581091226825-a6a2a5aee158"),
    price: 850000,
    unit: "piece",
    moq: 1,
    categoryId: "industrial",
    sellerId: "s1",
    location: "Mumbai",
    rating: 4.6,
    reviews: 32,
    inStock: true,
    tags: ["CNC", "milling", "industrial"],
  },
  {
    id: "p2",
    name: "IoT Temperature Sensor Module (Pack of 100)",
    description: "Wireless LoRa-enabled industrial-grade temperature sensors with -40°C to 125°C range. Battery life 5 years.",
    image: img("photo-1519389950473-47ba0277781c"),
    price: 24500,
    unit: "pack",
    moq: 5,
    categoryId: "electronics",
    sellerId: "s2",
    location: "Bengaluru",
    rating: 4.4,
    reviews: 58,
    inStock: true,
    tags: ["IoT", "sensor", "wireless"],
  },
  {
    id: "p3",
    name: "Premium Cotton Fabric Roll - 100m",
    description: "100% pure combed cotton, 180 GSM, suitable for shirts and ready-made garments. Available in 24 colors.",
    image: img("photo-1558769132-cb1aea458c5e"),
    price: 12800,
    unit: "roll",
    moq: 10,
    categoryId: "apparel",
    sellerId: "s3",
    location: "Surat",
    rating: 4.2,
    reviews: 124,
    inStock: true,
    tags: ["cotton", "fabric", "bulk"],
  },
  {
    id: "p4",
    name: "Hydraulic Power Press 100 Ton",
    description: "Heavy-duty H-frame hydraulic press with PLC control, ideal for sheet metal forming and stamping.",
    image: img("photo-1565停-1560179707-f14e90ef3623".replace("停-", "")),
    price: 1450000,
    unit: "piece",
    moq: 1,
    categoryId: "industrial",
    sellerId: "s1",
    location: "Mumbai",
    rating: 4.8,
    reviews: 18,
    inStock: true,
    tags: ["hydraulic", "press"],
  },
  {
    id: "p5",
    name: "Industrial PCB Assembly Service",
    description: "End-to-end PCB design, fabrication and SMT assembly. ISO 9001 certified with 48-hour turnaround.",
    image: img("photo-1518770660439-4636190af475"),
    price: 75,
    unit: "board",
    moq: 100,
    categoryId: "electronics",
    sellerId: "s2",
    location: "Bengaluru",
    rating: 4.7,
    reviews: 89,
    inStock: true,
    tags: ["PCB", "SMT", "service"],
  },
  {
    id: "p6",
    name: "Men's Cotton Formal Shirts (Bulk 500 pcs)",
    description: "Wholesale lot of 500 formal shirts. Sizes S-XXL, mixed colors. Export quality stitching.",
    image: img("photo-1602810318383-e386cc2a3ccf"),
    price: 187500,
    unit: "lot",
    moq: 1,
    categoryId: "apparel",
    sellerId: "s3",
    location: "Surat",
    rating: 4.1,
    reviews: 47,
    inStock: true,
    tags: ["shirts", "wholesale"],
  },
  {
    id: "p7",
    name: "Lathe Machine - All Geared 6 ft",
    description: "Heavy-duty all-geared lathe for precision turning operations. 1.5HP motor, swing 400mm.",
    image: img("photo-1504917595217-d4dc5ebe6122"),
    price: 215000,
    unit: "piece",
    moq: 1,
    categoryId: "industrial",
    sellerId: "s1",
    location: "Mumbai",
    rating: 4.5,
    reviews: 26,
    inStock: false,
    tags: ["lathe", "machining"],
  },
  {
    id: "p8",
    name: "Polyester Lining Fabric (5000m)",
    description: "Smooth polyester lining for garments and bags. 60 GSM, 58 inch width.",
    image: img("photo-1493612276216-ee3925520721"),
    price: 87500,
    unit: "lot",
    moq: 1,
    categoryId: "apparel",
    sellerId: "s3",
    location: "Surat",
    rating: 4.0,
    reviews: 31,
    inStock: true,
    tags: ["polyester", "fabric"],
  },
];

export const leads: Lead[] = [
  { id: "l1", productId: "p1", buyerName: "Arjun Mehta", buyerCompany: "Mehta Engineering", qty: 2, message: "Need delivery to Pune by next month. Please share best price.", status: "new", createdAt: "2026-04-22" },
  { id: "l2", productId: "p2", buyerName: "Priya Singh", buyerCompany: "Greenfield Farms", qty: 20, message: "Looking for bulk order with custom calibration.", status: "responded", createdAt: "2026-04-20" },
  { id: "l3", productId: "p3", buyerName: "Rahul Verma", buyerCompany: "Verma Garments", qty: 50, message: "Sample required before bulk order.", status: "new", createdAt: "2026-04-25" },
  { id: "l4", productId: "p5", buyerName: "Sneha Iyer", buyerCompany: "IoTronics Pvt Ltd", qty: 500, message: "Need quote for 4-layer PCB with assembly.", status: "closed", createdAt: "2026-04-15" },
];

export const users: User[] = [
  { id: "u1", name: "Demo Buyer", email: "buyer@demo.com", role: "buyer", company: "Acme Imports" },
  { id: "u2", name: "Demo Seller", email: "seller@demo.com", role: "seller", company: "Shakti Industrial Works" },
  { id: "u3", name: "Demo Admin", email: "admin@demo.com", role: "admin" },
];

export const locations = ["Mumbai", "Bengaluru", "Surat", "Delhi", "Chennai", "Pune", "Ahmedabad", "Hyderabad"];
