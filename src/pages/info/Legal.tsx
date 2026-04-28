import { useLocation } from "react-router-dom";

const CONTENT: Record<string, { title: string; sections: { h: string; p: string }[] }> = {
  "/terms": {
    title: "Terms of Service",
    sections: [
      { h: "1. Acceptance of Terms", p: "By accessing GoMart, you agree to comply with these Terms and all applicable laws." },
      { h: "2. User Accounts", p: "You are responsible for maintaining the confidentiality of your account credentials." },
      { h: "3. Transactions", p: "GoMart facilitates connections between buyers and sellers but is not a party to transactions." },
      { h: "4. Prohibited Conduct", p: "Users may not post illegal, fraudulent, or misleading listings." },
      { h: "5. Limitation of Liability", p: "GoMart is not liable for damages arising from use of the platform." },
    ],
  },
  "/privacy": {
    title: "Privacy Policy",
    sections: [
      { h: "1. Information We Collect", p: "We collect information you provide during registration, listings, and inquiries." },
      { h: "2. Use of Information", p: "Information is used to operate, improve, and personalize the GoMart experience." },
      { h: "3. Data Sharing", p: "We do not sell personal data. Information is shared only to fulfill inquiries you initiate." },
      { h: "4. Cookies", p: "We use cookies to enhance site functionality and analytics." },
      { h: "5. Your Rights", p: "You may request access, correction, or deletion of your personal data anytime." },
    ],
  },
  "/help": {
    title: "Help Center",
    sections: [
      { h: "Getting Started", p: "Create a free account as a buyer or seller to start using GoMart." },
      { h: "Posting a Requirement", p: "Buyers can post buy requirements to receive quotes from verified sellers." },
      { h: "Adding Products", p: "Sellers can list unlimited products with images, pricing, and specifications." },
      { h: "Lead Management", p: "Track inquiries and manage leads from your dashboard." },
      { h: "Contact Support", p: "Reach us at support@gomart.in or call +91 98765 43210." },
    ],
  },
  "/trust-safety": {
    title: "Trust & Safety",
    sections: [
      { h: "Verified Suppliers", p: "All sellers undergo KYC verification including GST and PAN checks." },
      { h: "Secure Communications", p: "All inquiries and messages are routed through GoMart's secure channels." },
      { h: "Fraud Protection", p: "Report suspicious activity to trust@gomart.in for immediate investigation." },
      { h: "Dispute Resolution", p: "Our mediation team helps resolve buyer-seller disputes fairly." },
    ],
  },
  "/careers": {
    title: "Careers at GoMart",
    sections: [
      { h: "Why GoMart", p: "Join a mission-driven team empowering millions of Indian businesses." },
      { h: "Open Roles", p: "Engineering, Sales, Category Management, Customer Success — we're hiring across functions." },
      { h: "Apply", p: "Send your resume to careers@gomart.in with the role in the subject." },
    ],
  },
};

const Legal = () => {
  const { pathname } = useLocation();
  const data = CONTENT[pathname] || CONTENT["/terms"];
  return (
    <div className="bg-muted/20 min-h-[70vh]">
      <section className="gradient-hero text-primary-foreground py-14">
        <div className="container-page">
          <h1 className="text-4xl font-extrabold">{data.title}</h1>
          <p className="text-white/80 mt-2 text-sm">Last updated: {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
        </div>
      </section>
      <section className="container-page py-10">
        <div className="max-w-3xl bg-card border border-border rounded-xl p-8 shadow-sm space-y-6">
          {data.sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-lg font-bold mb-2">{s.h}</h2>
              <p className="text-muted-foreground leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Legal;
