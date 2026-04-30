// Dummy data for the B2B marketplace. Mirrors a future REST API shape.
// 40+ products across 8 categories with realistic Indian B2B pricing & locations.

export type Category = { id: string; name: string; icon: string; image: string; count: number };
export type Spec = { name: string; value: string };
export type Review = { id: string; user: string; company?: string; rating: number; date: string; comment: string };
export type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  images?: string[];
  price: number;
  unit: string;
  moq: number;
  categoryId: string;
  sellerId: string;
  location: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
  brand?: string;
  specs?: Spec[];
  reviewsList?: Review[];
  badge?: "Bestseller" | "Top Seller" | "New" | "Trending" | "Hot Deal";
};
export type Seller = {
  id: string;
  name: string;
  logo: string;
  cover: string;
  location: string;
  verified: boolean;
  yearsActive: number;
  rating: number;
  responseRate: number;
  about: string;
  specialty: string;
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
  role: "buyer" | "seller" | "admin" | "exporter";
  company?: string;
};

// Helper for Unsplash images (consistent params)
const u = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const categories: Category[] = [
  { id: "industrial", name: "Industrial Machinery", icon: "Factory", image: u("photo-1565043666747-69f6646db940", 400), count: 12480 },
  { id: "electronics", name: "Electronics & Electrical", icon: "Cpu", image: u("photo-1518770660439-4636190af475", 400), count: 9820 },
  { id: "building", name: "Building & Construction", icon: "HardHat", image: u("photo-1503387762-592deb58ef4e", 400), count: 7650 },
  { id: "apparel", name: "Apparel & Fashion", icon: "Shirt", image: u("photo-1558769132-cb1aea458c5e", 400), count: 15230 },
  { id: "food", name: "Food & Beverages", icon: "Utensils", image: u("photo-1542838132-92c53300491e", 400), count: 5430 },
  { id: "medical", name: "Medical & Pharma", icon: "Stethoscope", image: u("photo-1584308666744-24d5c474f2ae", 400), count: 3210 },
  { id: "agriculture", name: "Agriculture", icon: "Wheat", image: u("photo-1574943320219-553eb213f72d", 400), count: 4670 },
  { id: "chemicals", name: "Chemicals & Polymers", icon: "FlaskConical", image: u("photo-1532634922-8fe0b757fb13", 400), count: 2890 },
  { id: "packaging", name: "Packaging", icon: "Package", image: u("photo-1607344645866-009c320b63e0", 400), count: 4120 },
  { id: "automotive", name: "Automotive Parts", icon: "Car", image: u("photo-1487754180451-c456f719a1fc", 400), count: 6780 },
  { id: "furniture", name: "Furniture", icon: "Armchair", image: u("photo-1555041469-a586c61ea9bc", 400), count: 3540 },
  { id: "handicraft", name: "Handicrafts", icon: "Palette", image: u("photo-1528360983277-13d401cdc186", 400), count: 2210 },
];

export const sellers: Seller[] = [
  {
    id: "s1", name: "Shakti Industrial Works",
    logo: u("photo-1560179707-f14e90ef3623", 200),
    cover: u("photo-1581094794329-c8112a89af12", 800),
    location: "Mumbai, Maharashtra", verified: true, yearsActive: 14, rating: 4.7, responseRate: 96,
    about: "Leading manufacturer of industrial CNC machines and precision tools serving 30+ countries.",
    specialty: "CNC Machines, Lathes, Hydraulic Presses",
    productIds: ["p1", "p4", "p7", "p21", "p28"],
  },
  {
    id: "s2", name: "Bharat Electronics Hub",
    logo: u("photo-1518770660439-4636190af475", 200),
    cover: u("photo-1518770660439-4636190af475", 800),
    location: "Bengaluru, Karnataka", verified: true, yearsActive: 8, rating: 4.5, responseRate: 89,
    about: "Trusted supplier of PCB assemblies, sensors and IoT modules for OEMs.",
    specialty: "PCB, IoT Sensors, Industrial Electronics",
    productIds: ["p2", "p5", "p15", "p22"],
  },
  {
    id: "s3", name: "Krishna Textiles",
    logo: u("photo-1558769132-cb1aea458c5e", 200),
    cover: u("photo-1558769132-cb1aea458c5e", 800),
    location: "Surat, Gujarat", verified: false, yearsActive: 22, rating: 4.3, responseRate: 78,
    about: "Bulk fabric, cotton, and ready-made garment exporter since 2002.",
    specialty: "Cotton, Silk, Polyester Fabrics",
    productIds: ["p3", "p6", "p8", "p17", "p29"],
  },
  {
    id: "s4", name: "Annapurna Foods Pvt Ltd",
    logo: u("photo-1542838132-92c53300491e", 200),
    cover: u("photo-1542838132-92c53300491e", 800),
    location: "Indore, Madhya Pradesh", verified: true, yearsActive: 18, rating: 4.6, responseRate: 92,
    about: "FSSAI certified manufacturer of pulses, spices, and organic foods for retail & HORECA.",
    specialty: "Pulses, Spices, Organic Foods",
    productIds: ["p9", "p18", "p25", "p33"],
  },
  {
    id: "s5", name: "MediCare Surgicals",
    logo: u("photo-1584308666744-24d5c474f2ae", 200),
    cover: u("photo-1584308666744-24d5c474f2ae", 800),
    location: "Chennai, Tamil Nadu", verified: true, yearsActive: 11, rating: 4.8, responseRate: 95,
    about: "ISO 13485 certified manufacturer of surgical instruments and disposables.",
    specialty: "Surgical Instruments, PPE, Diagnostics",
    productIds: ["p10", "p19", "p30"],
  },
  {
    id: "s6", name: "Punjab Agro Solutions",
    logo: u("photo-1574943320219-553eb213f72d", 200),
    cover: u("photo-1574943320219-553eb213f72d", 800),
    location: "Ludhiana, Punjab", verified: true, yearsActive: 16, rating: 4.4, responseRate: 87,
    about: "Agricultural equipment, seeds, and organic fertilisers supplier.",
    specialty: "Tractors, Seeds, Fertilisers",
    productIds: ["p11", "p20", "p31"],
  },
  {
    id: "s7", name: "Rajputana Handicrafts",
    logo: u("photo-1528360983277-13d401cdc186", 200),
    cover: u("photo-1528360983277-13d401cdc186", 800),
    location: "Jaipur, Rajasthan", verified: true, yearsActive: 25, rating: 4.9, responseRate: 91,
    about: "Heritage handicrafts, brassware, and decor exported to 40+ countries.",
    specialty: "Brassware, Wooden Decor, Handlooms",
    productIds: ["p12", "p26", "p34"],
  },
  {
    id: "s8", name: "Delhi Auto Components",
    logo: u("photo-1487754180451-c456f719a1fc", 200),
    cover: u("photo-1487754180451-c456f719a1fc", 800),
    location: "New Delhi", verified: true, yearsActive: 20, rating: 4.5, responseRate: 90,
    about: "OEM and aftermarket auto parts supplier for two-wheelers and four-wheelers.",
    specialty: "Brake Pads, Filters, Bearings",
    productIds: ["p13", "p23", "p32"],
  },
];

export const products: Product[] = [
  // Industrial
  { id: "p1", name: "CNC Vertical Milling Machine VMC-650", description: "High-precision 3-axis CNC milling machine with Fanuc controller, 10000 rpm spindle, and rigid cast-iron frame for heavy industrial use.", image: u("photo-1581091226825-a6a2a5aee158"), price: 850000, unit: "piece", moq: 1, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.6, reviews: 32, inStock: true, tags: ["CNC","milling"], badge: "Bestseller" },
  { id: "p4", name: "Hydraulic Power Press 100 Ton", description: "Heavy-duty H-frame hydraulic press with PLC control for sheet metal forming.", image: u("photo-1565043666747-69f6646db940"), price: 1450000, unit: "piece", moq: 1, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.8, reviews: 18, inStock: true, tags: ["hydraulic","press"], badge: "Top Seller" },
  { id: "p7", name: "Lathe Machine - All Geared 6 ft", description: "Heavy-duty all-geared lathe for precision turning. 1.5HP motor, 400mm swing.", image: u("photo-1504917595217-d4dc5ebe6122"), price: 215000, unit: "piece", moq: 1, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.5, reviews: 26, inStock: false, tags: ["lathe"] },
  { id: "p21", name: "Industrial Drill Machine 25mm", description: "Bench-top pillar drill with 4-speed gearbox, suitable for medium fabrication shops.", image: u("photo-1504148455328-c376907d081c"), price: 32500, unit: "piece", moq: 2, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.4, reviews: 64, inStock: true, tags: ["drill"], badge: "Trending" },
  { id: "p28", name: "MIG Welding Machine 400A", description: "Heavy-duty inverter MIG/MAG welder with digital display and gas regulator.", image: u("photo-1567789884554-0b844b597180"), price: 78500, unit: "piece", moq: 1, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.6, reviews: 41, inStock: true, tags: ["welding"] },
  { id: "p35", name: "Plasma Cutting Machine 100A", description: "Inverter-based plasma cutter for sheet metal up to 25mm thickness.", image: u("photo-1581092580497-e0d23cbdf1dc"), price: 145000, unit: "piece", moq: 1, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.7, reviews: 22, inStock: true, tags: ["plasma","cutting"] },
  { id: "p36", name: "Surface Grinding Machine 250x500", description: "Precision surface grinder with auto-feed and magnetic chuck.", image: u("photo-1565043666747-69f6646db940"), price: 295000, unit: "piece", moq: 1, categoryId: "industrial", sellerId: "s1", location: "Mumbai", rating: 4.5, reviews: 12, inStock: true, tags: ["grinder"] },

  // Electronics
  { id: "p2", name: "IoT Temperature Sensor Module (Pack of 100)", description: "Wireless LoRa-enabled industrial-grade temperature sensors. -40°C to 125°C range.", image: u("photo-1519389950473-47ba0277781c"), price: 24500, unit: "pack", moq: 5, categoryId: "electronics", sellerId: "s2", location: "Bengaluru", rating: 4.4, reviews: 58, inStock: true, tags: ["IoT","sensor"], badge: "Hot Deal" },
  { id: "p5", name: "Industrial PCB Assembly Service", description: "End-to-end PCB design, fabrication and SMT assembly. ISO 9001, 48-hour turnaround.", image: u("photo-1518770660439-4636190af475"), price: 75, unit: "board", moq: 100, categoryId: "electronics", sellerId: "s2", location: "Bengaluru", rating: 4.7, reviews: 89, inStock: true, tags: ["PCB"] },
  { id: "p15", name: "Solar Inverter 5kVA Hybrid", description: "MPPT-based hybrid solar inverter with grid-tie, suitable for commercial rooftop installations.", image: u("photo-1509391366360-2e959784a276"), price: 68500, unit: "piece", moq: 1, categoryId: "electronics", sellerId: "s2", location: "Bengaluru", rating: 4.6, reviews: 73, inStock: true, tags: ["solar","inverter"], badge: "Trending" },
  { id: "p22", name: "LED Bulb 9W Pack of 50", description: "BIS approved energy-saving LED bulbs with 2-year warranty.", image: u("photo-1565636192335-e92c1f04ea7c"), price: 4250, unit: "pack", moq: 10, categoryId: "electronics", sellerId: "s2", location: "Bengaluru", rating: 4.3, reviews: 215, inStock: true, tags: ["LED"] },
  { id: "p37", name: "Industrial CCTV Camera 4MP IP", description: "PoE network IP camera with night vision, IP67 weatherproof housing.", image: u("photo-1557804506-669a67965ba0"), price: 6850, unit: "piece", moq: 5, categoryId: "electronics", sellerId: "s2", location: "Bengaluru", rating: 4.5, reviews: 102, inStock: true, tags: ["CCTV"] },
  { id: "p38", name: "Servo Motor 1.5kW with Driver", description: "AC servo motor and digital driver for CNC and automation applications.", image: u("photo-1518770660439-4636190af475"), price: 28500, unit: "set", moq: 2, categoryId: "electronics", sellerId: "s2", location: "Bengaluru", rating: 4.6, reviews: 36, inStock: true, tags: ["servo","motor"] },

  // Apparel
  { id: "p3", name: "Premium Cotton Fabric Roll - 100m", description: "100% combed cotton, 180 GSM, 24 colors, suitable for shirting and ready-made garments.", image: u("photo-1558769132-cb1aea458c5e"), price: 12800, unit: "roll", moq: 10, categoryId: "apparel", sellerId: "s3", location: "Surat", rating: 4.2, reviews: 124, inStock: true, tags: ["cotton","fabric"], badge: "Bestseller" },
  { id: "p6", name: "Men's Cotton Formal Shirts (Bulk 500 pcs)", description: "Wholesale lot of 500 formal shirts. Sizes S-XXL, mixed colors. Export quality.", image: u("photo-1602810318383-e386cc2a3ccf"), price: 187500, unit: "lot", moq: 1, categoryId: "apparel", sellerId: "s3", location: "Surat", rating: 4.1, reviews: 47, inStock: true, tags: ["shirts","wholesale"] },
  { id: "p8", name: "Polyester Lining Fabric (5000m)", description: "Smooth polyester lining for garments and bags. 60 GSM, 58 inch width.", image: u("photo-1493612276216-ee3925520721"), price: 87500, unit: "lot", moq: 1, categoryId: "apparel", sellerId: "s3", location: "Surat", rating: 4.0, reviews: 31, inStock: true, tags: ["polyester"] },
  { id: "p17", name: "Cotton Saree Bulk Pack (50 pcs)", description: "Soft cotton sarees with traditional prints. Mix design pack for retail stores.", image: u("photo-1610030469983-98e550d6193c"), price: 32500, unit: "pack", moq: 2, categoryId: "apparel", sellerId: "s3", location: "Surat", rating: 4.5, reviews: 88, inStock: true, tags: ["saree"], badge: "Hot Deal" },
  { id: "p29", name: "Denim Jeans Wholesale (200 pcs)", description: "Stretchable denim jeans for men. Mixed sizes 30-38.", image: u("photo-1542272604-787c3835535d"), price: 96000, unit: "lot", moq: 1, categoryId: "apparel", sellerId: "s3", location: "Surat", rating: 4.2, reviews: 64, inStock: true, tags: ["denim"] },
  { id: "p39", name: "Kids T-Shirts Bulk (500 pcs)", description: "Soft cotton printed t-shirts for kids 2-12 years. Mixed colors and prints.", image: u("photo-1503944583220-79d8926ad5e2"), price: 67500, unit: "lot", moq: 1, categoryId: "apparel", sellerId: "s3", location: "Surat", rating: 4.3, reviews: 92, inStock: true, tags: ["kids"] },

  // Food & Bev
  { id: "p9", name: "Basmati Rice Premium 25kg", description: "Aged 1121 basmati rice, double-polished. Export quality.", image: u("photo-1586201375761-83865001e31c"), price: 4500, unit: "bag", moq: 20, categoryId: "food", sellerId: "s4", location: "Indore", rating: 4.8, reviews: 312, inStock: true, tags: ["rice","basmati"], badge: "Bestseller" },
  { id: "p18", name: "Organic Turmeric Powder 50kg", description: "Pure curcumin-rich turmeric powder, no fillers. FSSAI certified.", image: u("photo-1615485925873-cc81d3553a82"), price: 12500, unit: "bag", moq: 5, categoryId: "food", sellerId: "s4", location: "Indore", rating: 4.7, reviews: 187, inStock: true, tags: ["turmeric","spice"] },
  { id: "p25", name: "Toor Dal Premium 50kg", description: "Polished split pigeon peas, sortexed and cleaned.", image: u("photo-1599909533730-8a2d6caa54e1"), price: 6800, unit: "bag", moq: 10, categoryId: "food", sellerId: "s4", location: "Indore", rating: 4.5, reviews: 134, inStock: true, tags: ["dal"] },
  { id: "p33", name: "Cold Pressed Mustard Oil 15L", description: "Kachi ghani mustard oil, traditional cold-pressed process.", image: u("photo-1474979266404-7eaacbcd87c5"), price: 2150, unit: "tin", moq: 12, categoryId: "food", sellerId: "s4", location: "Indore", rating: 4.6, reviews: 98, inStock: true, tags: ["oil"] },
  { id: "p40", name: "Garam Masala Whole 25kg", description: "Premium blend of whole garam masala spices for restaurants and food processors.", image: u("photo-1596797038530-2c107229654b"), price: 8750, unit: "bag", moq: 5, categoryId: "food", sellerId: "s4", location: "Indore", rating: 4.7, reviews: 67, inStock: true, tags: ["spice"], badge: "New" },

  // Medical
  { id: "p10", name: "Surgical Gloves Latex (Box of 100)", description: "Powder-free, sterile latex examination gloves. CE & FDA approved.", image: u("photo-1583912267550-5fbf3e4e2f7d"), price: 285, unit: "box", moq: 100, categoryId: "medical", sellerId: "s5", location: "Chennai", rating: 4.6, reviews: 421, inStock: true, tags: ["gloves","PPE"], badge: "Trending" },
  { id: "p19", name: "Digital Thermometer Wholesale (50 pcs)", description: "Fast 10-second digital thermometer with fever alarm.", image: u("photo-1584308666744-24d5c474f2ae"), price: 4750, unit: "pack", moq: 5, categoryId: "medical", sellerId: "s5", location: "Chennai", rating: 4.5, reviews: 156, inStock: true, tags: ["thermometer"] },
  { id: "p30", name: "Surgical Mask 3-Ply (Carton 2000pcs)", description: "Bacterial filtration efficiency >98%, soft ear-loops.", image: u("photo-1584634731339-252c581abfc5"), price: 3200, unit: "carton", moq: 5, categoryId: "medical", sellerId: "s5", location: "Chennai", rating: 4.4, reviews: 289, inStock: true, tags: ["mask"], badge: "Hot Deal" },
  { id: "p41", name: "Stethoscope Dual Head (Pack of 25)", description: "Cardiology-grade dual head stethoscopes for medical institutions.", image: u("photo-1584515933487-779824d29309"), price: 18750, unit: "pack", moq: 2, categoryId: "medical", sellerId: "s5", location: "Chennai", rating: 4.8, reviews: 73, inStock: true, tags: ["stethoscope"] },

  // Agriculture
  { id: "p11", name: "Mini Tractor 25 HP", description: "Compact 4WD mini tractor ideal for small and medium farms. Diesel engine.", image: u("photo-1599933310642-8f07bdea7cef"), price: 425000, unit: "piece", moq: 1, categoryId: "agriculture", sellerId: "s6", location: "Ludhiana", rating: 4.7, reviews: 56, inStock: true, tags: ["tractor"], badge: "Top Seller" },
  { id: "p20", name: "Hybrid Wheat Seeds 50kg", description: "High-yield rust-resistant wheat seeds, certified by ICAR.", image: u("photo-1574943320219-553eb213f72d"), price: 3850, unit: "bag", moq: 10, categoryId: "agriculture", sellerId: "s6", location: "Ludhiana", rating: 4.5, reviews: 142, inStock: true, tags: ["seeds","wheat"] },
  { id: "p31", name: "Organic NPK Fertilizer 50kg", description: "Bio-enriched NPK 19-19-19 with organic carbon for sustained crop nutrition.", image: u("photo-1530836369250-ef72a3f5cda8"), price: 1850, unit: "bag", moq: 20, categoryId: "agriculture", sellerId: "s6", location: "Ludhiana", rating: 4.4, reviews: 98, inStock: true, tags: ["fertilizer"] },
  { id: "p42", name: "Drip Irrigation Kit 1 Acre", description: "Complete drip irrigation system with filter, valves, and 16mm laterals.", image: u("photo-1625246333195-78d9c38ad449"), price: 28500, unit: "set", moq: 1, categoryId: "agriculture", sellerId: "s6", location: "Ludhiana", rating: 4.6, reviews: 67, inStock: true, tags: ["irrigation"], badge: "Trending" },

  // Handicrafts
  { id: "p12", name: "Brass Decorative Lamp Set (10 pcs)", description: "Hand-engraved brass table lamps with intricate Rajasthani motifs.", image: u("photo-1528360983277-13d401cdc186"), price: 18500, unit: "set", moq: 1, categoryId: "handicraft", sellerId: "s7", location: "Jaipur", rating: 4.9, reviews: 84, inStock: true, tags: ["brass","decor"], badge: "Bestseller" },
  { id: "p26", name: "Wooden Carved Wall Panel", description: "Sheesham wood hand-carved decorative panels, 4x6 ft.", image: u("photo-1452860606245-08befc0ff44b"), price: 14500, unit: "piece", moq: 5, categoryId: "handicraft", sellerId: "s7", location: "Jaipur", rating: 4.8, reviews: 32, inStock: true, tags: ["wood"] },
  { id: "p34", name: "Handloom Cushion Covers (Set of 50)", description: "Block-printed cotton cushion covers in vibrant traditional patterns.", image: u("photo-1493663284031-b7e3aefcae8e"), price: 9500, unit: "set", moq: 2, categoryId: "handicraft", sellerId: "s7", location: "Jaipur", rating: 4.7, reviews: 56, inStock: true, tags: ["handloom"] },

  // Automotive
  { id: "p13", name: "Brake Pads Set - Universal (50 sets)", description: "OEM-grade ceramic brake pads compatible with major Indian car brands.", image: u("photo-1487754180451-c456f719a1fc"), price: 18500, unit: "lot", moq: 2, categoryId: "automotive", sellerId: "s8", location: "Delhi", rating: 4.5, reviews: 178, inStock: true, tags: ["brake"] },
  { id: "p23", name: "Engine Oil Filter (Pack of 100)", description: "High-flow engine oil filters for petrol and diesel vehicles.", image: u("photo-1486262715619-67b85e0b08d3"), price: 12500, unit: "pack", moq: 5, categoryId: "automotive", sellerId: "s8", location: "Delhi", rating: 4.4, reviews: 134, inStock: true, tags: ["filter"], badge: "Hot Deal" },
  { id: "p32", name: "Tubeless Tyre 165/80 R14 (Pack of 4)", description: "Long-life radial tubeless tyres for hatchbacks and sedans.", image: u("photo-1492144534655-ae79c964c9d7"), price: 14500, unit: "set", moq: 5, categoryId: "automotive", sellerId: "s8", location: "Delhi", rating: 4.6, reviews: 92, inStock: true, tags: ["tyre"] },
  { id: "p43", name: "Two-wheeler Battery 12V 9Ah (50 pcs)", description: "Maintenance-free sealed batteries for motorcycles.", image: u("photo-1606293459339-aa5d34a7b0e1"), price: 67500, unit: "lot", moq: 1, categoryId: "automotive", sellerId: "s8", location: "Delhi", rating: 4.3, reviews: 78, inStock: true, tags: ["battery"] },

  // Building & Construction
  { id: "p14", name: "TMT Steel Bars 12mm (1 ton)", description: "Fe-500D grade TMT bars conforming to IS 1786, ideal for high-rise construction.", image: u("photo-1503387762-592deb58ef4e"), price: 65000, unit: "ton", moq: 5, categoryId: "building", sellerId: "s1", location: "Mumbai", rating: 4.6, reviews: 234, inStock: true, tags: ["steel","TMT"], badge: "Trending" },
  { id: "p24", name: "PPC Cement 50kg Bag (Pallet 40)", description: "Portland Pozzolana Cement bags suitable for all construction works.", image: u("photo-1565636192335-e92c1f04ea7c"), price: 15800, unit: "pallet", moq: 5, categoryId: "building", sellerId: "s1", location: "Mumbai", rating: 4.5, reviews: 167, inStock: true, tags: ["cement"] },

  // Packaging
  { id: "p16", name: "Corrugated Boxes 5-Ply (500 pcs)", description: "Heavy-duty corrugated boxes 18x12x10 inches, ideal for e-commerce shipments.", image: u("photo-1607344645866-009c320b63e0"), price: 8500, unit: "lot", moq: 2, categoryId: "packaging", sellerId: "s4", location: "Indore", rating: 4.4, reviews: 256, inStock: true, tags: ["packaging","box"] },
  { id: "p27", name: "BOPP Tape 2 inch (Carton 144 rolls)", description: "Strong adhesive transparent BOPP packing tape, 100m per roll.", image: u("photo-1607344645866-009c320b63e0"), price: 5400, unit: "carton", moq: 5, categoryId: "packaging", sellerId: "s4", location: "Indore", rating: 4.3, reviews: 198, inStock: true, tags: ["tape"], badge: "Hot Deal" },

  // Furniture
  { id: "p44", name: "Office Mesh Chair (Lot of 20)", description: "Ergonomic mesh office chairs with adjustable arms and lumbar support.", image: u("photo-1592078615290-033ee584e267"), price: 89500, unit: "lot", moq: 1, categoryId: "furniture", sellerId: "s7", location: "Jaipur", rating: 4.5, reviews: 73, inStock: true, tags: ["chair","office"] },
  { id: "p45", name: "Sheesham Wood Dining Table 6-Seater", description: "Solid Sheesham wood dining table with hand-finished polish.", image: u("photo-1555041469-a586c61ea9bc"), price: 38500, unit: "piece", moq: 2, categoryId: "furniture", sellerId: "s7", location: "Jaipur", rating: 4.8, reviews: 45, inStock: true, tags: ["dining","wood"], badge: "New" },

  // Chemicals
  { id: "p46", name: "Industrial Caustic Soda Flakes 50kg", description: "98% pure caustic soda flakes for textile and detergent industries.", image: u("photo-1532634922-8fe0b757fb13"), price: 3850, unit: "bag", moq: 20, categoryId: "chemicals", sellerId: "s2", location: "Bengaluru", rating: 4.5, reviews: 112, inStock: true, tags: ["chemical"] },
  { id: "p47", name: "PVC Resin Granules 25kg", description: "Suspension-grade PVC resin for pipe and profile extrusion.", image: u("photo-1581094794329-c8112a89af12"), price: 2850, unit: "bag", moq: 40, categoryId: "chemicals", sellerId: "s2", location: "Bengaluru", rating: 4.4, reviews: 87, inStock: true, tags: ["polymer","PVC"] },
];

export const leads: Lead[] = [
  { id: "l1", productId: "p1", buyerName: "Arjun Mehta", buyerCompany: "Mehta Engineering", qty: 2, message: "Need delivery to Pune by next month. Please share best price.", status: "new", createdAt: "2026-04-22" },
  { id: "l2", productId: "p2", buyerName: "Priya Singh", buyerCompany: "Greenfield Farms", qty: 20, message: "Looking for bulk order with custom calibration.", status: "responded", createdAt: "2026-04-20" },
  { id: "l3", productId: "p3", buyerName: "Rahul Verma", buyerCompany: "Verma Garments", qty: 50, message: "Sample required before bulk order.", status: "new", createdAt: "2026-04-25" },
  { id: "l4", productId: "p5", buyerName: "Sneha Iyer", buyerCompany: "IoTronics Pvt Ltd", qty: 500, message: "Need quote for 4-layer PCB with assembly.", status: "closed", createdAt: "2026-04-15" },
  { id: "l5", productId: "p9", buyerName: "Vikram Joshi", buyerCompany: "Joshi Foods", qty: 100, message: "Monthly supply required. Need annual rate contract.", status: "new", createdAt: "2026-04-26" },
  { id: "l6", productId: "p11", buyerName: "Sukhwinder Singh", buyerCompany: "Singh Agro", qty: 5, message: "Demo needed before purchase.", status: "responded", createdAt: "2026-04-23" },
  { id: "l7", productId: "p17", buyerName: "Meera Nair", buyerCompany: "Nair Boutique", qty: 10, message: "Looking for new designs. Share catalog.", status: "new", createdAt: "2026-04-26" },
];

export const users: User[] = [
  { id: "u1", name: "Demo Buyer", email: "buyer@demo.com", role: "buyer", company: "Acme Imports" },
  { id: "u2", name: "Demo Seller", email: "seller@demo.com", role: "seller", company: "Shakti Industrial Works" },
  { id: "u3", name: "Demo Admin", email: "admin@demo.com", role: "admin" },
  { id: "u4", name: "Arjun Mehta", email: "arjun@mehta.in", role: "buyer", company: "Mehta Engineering" },
  { id: "u5", name: "Priya Singh", email: "priya@greenfield.com", role: "buyer", company: "Greenfield Farms" },
  { id: "u6", name: "Krishna Patel", email: "krishna@ktextiles.com", role: "seller", company: "Krishna Textiles" },
  { id: "u7", name: "Demo Exporter", email: "exporter@demo.com", role: "exporter", company: "India Exports Ltd" },
];

export const locations = ["Mumbai", "Bengaluru", "Surat", "Delhi", "Chennai", "Pune", "Ahmedabad", "Hyderabad", "Indore", "Ludhiana", "Jaipur", "Kolkata"];

// ---- Auto-enrich every product with gallery, brand, specs and dummy reviews ----
// Curated, category-relevant Unsplash photo IDs so galleries always match the product type.
export const categoryImagePool: Record<string, string[]> = {
  industrial: [
    "photo-1581091226825-a6a2a5aee158", "photo-1565043666747-69f6646db940",
    "photo-1504917595217-d4dc5ebe6122", "photo-1567789884554-0b844b597180",
    "photo-1504148455328-c376907d081c", "photo-1581092580497-e0d23cbdf1dc",
    "photo-1581092918056-0c4c3acd3789", "photo-1565793298595-6a879b1d9492",
  ],
  electronics: [
    "photo-1518770660439-4636190af475", "photo-1519389950473-47ba0277781c",
    "photo-1509391366360-2e959784a276", "photo-1557804506-669a67965ba0",
    "photo-1565636192335-e92c1f04ea7c", "photo-1496181133206-80ce9b88a853",
    "photo-1550009158-9ebf69173e03", "photo-1581092921461-eab10380ed66",
  ],
  apparel: [
    "photo-1558769132-cb1aea458c5e", "photo-1602810318383-e386cc2a3ccf",
    "photo-1493612276216-ee3925520721", "photo-1610030469983-98e550d6193c",
    "photo-1542272604-787c3835535d", "photo-1503944583220-79d8926ad5e2",
    "photo-1521572163474-6864f9cf17ab", "photo-1551232864-3f0890e580d9",
  ],
  food: [
    "photo-1586201375761-83865001e31c", "photo-1615485925873-cc81d3553a82",
    "photo-1599909533730-8a2d6caa54e1", "photo-1474979266404-7eaacbcd87c5",
    "photo-1596797038530-2c107229654b", "photo-1542838132-92c53300491e",
    "photo-1606491956689-2ea866880c84", "photo-1565098772267-60af42b81ef2",
  ],
  medical: [
    "photo-1583912267550-5fbf3e4e2f7d", "photo-1584308666744-24d5c474f2ae",
    "photo-1584634731339-252c581abfc5", "photo-1584515933487-779824d29309",
    "photo-1576091160550-2173dba999ef", "photo-1551601651-2a8555f1a136",
    "photo-1631815589968-fdb09a223b1e", "photo-1579684385127-1ef15d508118",
  ],
  agriculture: [
    "photo-1599933310642-8f07bdea7cef", "photo-1574943320219-553eb213f72d",
    "photo-1530836369250-ef72a3f5cda8", "photo-1625246333195-78d9c38ad449",
    "photo-1500595046743-cd271d694d30", "photo-1464226184884-fa280b87c399",
    "photo-1592982537447-7440770faae9", "photo-1601593768799-76e3a83b0c3a",
  ],
  handicraft: [
    "photo-1528360983277-13d401cdc186", "photo-1452860606245-08befc0ff44b",
    "photo-1493663284031-b7e3aefcae8e", "photo-1610701596061-2ecf227e85b2",
    "photo-1606293459339-aa5d34a7b0e1", "photo-1578749556568-bc2c40e68b61",
    "photo-1606744837616-56c9a5c6a6eb", "photo-1582719471384-894fbb16e074",
  ],
  automotive: [
    "photo-1487754180451-c456f719a1fc", "photo-1486262715619-67b85e0b08d3",
    "photo-1492144534655-ae79c964c9d7", "photo-1606293459339-aa5d34a7b0e1",
    "photo-1530046339160-ce3e530c7d2f", "photo-1542362567-b07e54358753",
    "photo-1503376780353-7e6692767b70", "photo-1568605117036-5fe5e7bab0b7",
  ],
  building: [
    "photo-1503387762-592deb58ef4e", "photo-1581094794329-c8112a89af12",
    "photo-1541888946425-d81bb19240f5", "photo-1590725140246-20acdee442be",
    "photo-1504307651254-35680f356dfd", "photo-1517089596392-fb9a9033e05b",
    "photo-1504917595217-d4dc5ebe6122", "photo-1503387837-b154d5074bd2",
  ],
  packaging: [
    "photo-1607344645866-009c320b63e0", "photo-1607349913338-fca6f7fc42d0",
    "photo-1530041686259-53c40dffc8c3", "photo-1586528116311-ad8dd3c8310d",
    "photo-1595246140462-0d2eed1ea24f", "photo-1612966809470-d8b76b2bf4b4",
    "photo-1573766917563-541a8b39dcfd", "photo-1611784728558-6a7645e72692",
  ],
  furniture: [
    "photo-1555041469-a586c61ea9bc", "photo-1592078615290-033ee584e267",
    "photo-1567538096630-e0c55bd6374c", "photo-1540574163026-643ea20ade25",
    "photo-1538688525198-9b88f6f53126", "photo-1493663284031-b7e3aefcae8e",
    "photo-1524758631624-e2822e304c36", "photo-1598300042247-d088f8ab3a91",
  ],
  chemicals: [
    "photo-1532634922-8fe0b757fb13", "photo-1581094794329-c8112a89af12",
    "photo-1614935151651-0bea6508db6b", "photo-1582719471384-894fbb16e074",
    "photo-1603126857599-f6e157fa2fe6", "photo-1628595351029-c2bf17511435",
    "photo-1554475901-4538ddfbccc2", "photo-1611273426858-450d8e3c9fce",
  ],
};
const galleryPool = categoryImagePool.industrial;

const brandsPool = ["Bharat Industries", "ShaktiPro", "Krishna Mills", "Annapurna", "MediCare", "GoldStar", "Indus Tech", "Maharaja"];
const reviewerNames = [
  ["Rohit Sharma", "Sharma Traders"],
  ["Priya Patel", "Patel Exports"],
  ["Amit Verma", "Verma & Sons"],
  ["Sneha Iyer", "IoTronics Pvt Ltd"],
  ["Vikram Joshi", "Joshi Foods"],
  ["Meera Nair", "Nair Boutique"],
  ["Sandeep Kumar", "SK Engineering"],
];

const reviewComments = [
  "Excellent quality and on-time delivery. Will order again for our next project.",
  "Good product, packaging could be better but overall value for money.",
  "Premium build quality, exactly as described. Supplier was very responsive.",
  "Bulk pricing is unbeatable. Used for our retail outlet — customers love it.",
  "Slight delay in shipping but the product met all our specs. Recommended.",
  "Top-notch finish. Already placed a repeat order for our Pune branch.",
];

const baseSpecs = (p: Product): Spec[] => {
  const cat = p.categoryId;
  const common: Spec[] = [
    { name: "Brand", value: brandsPool[p.id.charCodeAt(1) % brandsPool.length] },
    { name: "Country of Origin", value: "Made in India" },
    { name: "Minimum Order", value: `${p.moq} ${p.unit}` },
    { name: "Packaging Type", value: "Standard Carton" },
    { name: "Delivery Time", value: "7-14 working days" },
    { name: "Payment Terms", value: "30% Advance, balance on delivery" },
  ];
  const catSpecs: Record<string, Spec[]> = {
    industrial: [
      { name: "Material", value: "Cast Iron / MS" },
      { name: "Power Supply", value: "415V, 3-phase, 50Hz" },
      { name: "Warranty", value: "12 months on manufacturing defects" },
      { name: "Certification", value: "ISO 9001:2015" },
    ],
    electronics: [
      { name: "Operating Voltage", value: "12V – 24V DC" },
      { name: "Operating Temperature", value: "-20°C to 70°C" },
      { name: "Certification", value: "BIS, RoHS Compliant" },
      { name: "Warranty", value: "24 months replacement" },
    ],
    apparel: [
      { name: "Material", value: "100% Combed Cotton" },
      { name: "Fabric Weight (GSM)", value: "180" },
      { name: "Wash Care", value: "Machine wash cold" },
      { name: "Available Sizes", value: "S, M, L, XL, XXL" },
    ],
    food: [
      { name: "Shelf Life", value: "12 months" },
      { name: "Certification", value: "FSSAI Certified" },
      { name: "Storage", value: "Cool & dry place" },
      { name: "Packaging Size", value: "25 / 50 kg PP bag" },
    ],
    medical: [
      { name: "Certification", value: "CE, FDA, ISO 13485" },
      { name: "Sterilization", value: "EtO sterilized" },
      { name: "Shelf Life", value: "36 months" },
      { name: "Single Use", value: "Yes" },
    ],
    agriculture: [
      { name: "Engine Type", value: "Diesel, 3 cylinder" },
      { name: "Warranty", value: "2 years / 2000 hours" },
      { name: "Suitable For", value: "Small & medium farms" },
      { name: "Service Network", value: "Pan India" },
    ],
    handicraft: [
      { name: "Material", value: "Brass / Sheesham wood" },
      { name: "Finish", value: "Hand polished" },
      { name: "Customisation", value: "Available on bulk orders" },
      { name: "Export Quality", value: "Yes" },
    ],
    automotive: [
      { name: "Compatibility", value: "Universal — major Indian models" },
      { name: "Material", value: "Premium Ceramic / Steel" },
      { name: "Warranty", value: "12 months / 20,000 km" },
      { name: "Certification", value: "OEM Approved" },
    ],
    building: [
      { name: "Grade", value: "Fe-500D / OPC 53" },
      { name: "Standard", value: "IS 1786 / IS 269" },
      { name: "Application", value: "RCC, high-rise construction" },
      { name: "Loading Type", value: "Truck Load (TL)" },
    ],
    packaging: [
      { name: "Material", value: "5-ply Corrugated Kraft" },
      { name: "Burst Strength", value: "18 kg/cm²" },
      { name: "Customisation", value: "Printing available" },
      { name: "Bundle Pack", value: "100 pcs" },
    ],
    furniture: [
      { name: "Material", value: "Sheesham / Engineered Wood" },
      { name: "Finish", value: "Honey / Walnut polish" },
      { name: "Assembly", value: "Easy DIY assembly" },
      { name: "Warranty", value: "24 months" },
    ],
    chemicals: [
      { name: "Purity", value: "≥ 98%" },
      { name: "Form", value: "Flakes / Granules" },
      { name: "HSN Code", value: "28151200" },
      { name: "MSDS", value: "Available on request" },
    ],
  };
  return [...(catSpecs[cat] || []), ...common];
};

const buildReviews = (p: Product): Review[] => {
  const count = Math.min(5, Math.max(3, p.reviews % 5 + 3));
  return Array.from({ length: count }).map((_, i) => {
    const idx = (p.id.charCodeAt(1) + i) % reviewerNames.length;
    return {
      id: `${p.id}-r${i}`,
      user: reviewerNames[idx][0],
      company: reviewerNames[idx][1],
      rating: Math.max(3, Math.min(5, Math.round((p.rating + (i % 2 === 0 ? 0.2 : -0.3)) * 2) / 2)),
      date: `2026-0${(i % 4) + 1}-1${i + 2}`,
      comment: reviewComments[(p.id.charCodeAt(1) + i) % reviewComments.length],
    };
  });
};

const buildGallery = (p: Product): string[] => {
  // Always pull thumbnails from the SAME category as the product so the gallery is relevant.
  const pool = categoryImagePool[p.categoryId] || galleryPool;
  const start = p.id.charCodeAt(1) % pool.length;
  const extra = [0, 1, 2, 3].map((k) => `https://images.unsplash.com/${pool[(start + k) % pool.length]}?auto=format&fit=crop&w=900&q=70`);
  // Primary image first; dedupe in case extras repeat it
  const seen = new Set<string>();
  return [p.image, ...extra].filter((src) => {
    const key = src.split("?")[0];
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 5);
};

products.forEach((p) => {
  if (!p.images) p.images = buildGallery(p);
  if (!p.brand) p.brand = brandsPool[p.id.charCodeAt(1) % brandsPool.length];
  if (!p.specs) p.specs = baseSpecs(p);
  if (!p.reviewsList) p.reviewsList = buildReviews(p);
});
