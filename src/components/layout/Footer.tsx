import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone } from "lucide-react";

export const Footer = () => (
  <footer className="bg-sidebar text-sidebar-foreground mt-16">
    <div className="container-page py-12 grid gap-8 md:grid-cols-5">
      <div className="md:col-span-2">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-md bg-accent grid place-items-center text-accent-foreground font-extrabold">G</div>
          <span className="font-extrabold text-lg">Go<span className="text-accent">Mart</span></span>
        </div>
        <p className="text-sm text-sidebar-foreground/70 max-w-sm mb-4">
          India's trusted B2B marketplace — connecting verified buyers and sellers across 100+ industries.
        </p>
        <div className="space-y-1.5 text-sm text-sidebar-foreground/70">
          <div className="flex items-center gap-2"><Phone className="h-4 w-4" />+91 98765 43210</div>
          <div className="flex items-center gap-2"><Mail className="h-4 w-4" />support@gomart.in</div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
            <a key={i} href="#" className="w-8 h-8 rounded-md bg-sidebar-accent grid place-items-center hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors" aria-label="social">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Marketplace</h4>
        <ul className="space-y-2 text-sm text-sidebar-foreground/70">
          <li><Link to="/products" className="hover:text-sidebar-primary">All Products</Link></li>
          <li><Link to="/products" className="hover:text-sidebar-primary">Categories</Link></li>
          <li><Link to="/sell" className="hover:text-sidebar-primary">Become a Seller</Link></li>
          <li><Link to="/exporters" className="hover:text-sidebar-primary">GoMart Export</Link></li>
          <li><Link to="/help" className="hover:text-sidebar-primary">Post Requirement</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Company</h4>
        <ul className="space-y-2 text-sm text-sidebar-foreground/70">
          <li><Link to="/about" className="hover:text-sidebar-primary">About Us</Link></li>
          <li><Link to="/careers" className="hover:text-sidebar-primary">Careers</Link></li>
          <li><Link to="/contact" className="hover:text-sidebar-primary">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Support</h4>
        <ul className="space-y-2 text-sm text-sidebar-foreground/70">
          <li><Link to="/help" className="hover:text-sidebar-primary">Help Center</Link></li>
          <li><Link to="/trust-safety" className="hover:text-sidebar-primary">Trust & Safety</Link></li>
          <li><Link to="/terms" className="hover:text-sidebar-primary">Terms of Service</Link></li>
          <li><Link to="/privacy" className="hover:text-sidebar-primary">Privacy Policy</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-sidebar-border">
      <div className="container-page py-5 text-xs text-sidebar-foreground/60 flex flex-wrap justify-between gap-2">
        <span>© {new Date().getFullYear()} GoMart. All rights reserved.</span>
        <span>Made in India, for Indian businesses.</span>
      </div>
    </div>
  </footer>
);
