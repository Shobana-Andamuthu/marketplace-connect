import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="bg-sidebar text-sidebar-foreground mt-16">
    <div className="container-page py-12 grid gap-8 md:grid-cols-4">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-md bg-accent grid place-items-center text-accent-foreground font-extrabold">G</div>
          <span className="font-extrabold text-lg">Go<span className="text-accent">Mart</span></span>
        </div>
        <p className="text-sm text-sidebar-foreground/70">
          India's trusted B2B marketplace — connecting verified buyers and sellers across 100+ industries.
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Marketplace</h4>
        <ul className="space-y-2 text-sm text-sidebar-foreground/70">
          <li><Link to="/products" className="hover:text-sidebar-primary">All Products</Link></li>
          <li><Link to="/products" className="hover:text-sidebar-primary">Categories</Link></li>
          <li><Link to="/sell" className="hover:text-sidebar-primary">Become a Seller</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Company</h4>
        <ul className="space-y-2 text-sm text-sidebar-foreground/70">
          <li><a href="#" className="hover:text-sidebar-primary">About Us</a></li>
          <li><a href="#" className="hover:text-sidebar-primary">Careers</a></li>
          <li><a href="#" className="hover:text-sidebar-primary">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Support</h4>
        <ul className="space-y-2 text-sm text-sidebar-foreground/70">
          <li><a href="#" className="hover:text-sidebar-primary">Help Center</a></li>
          <li><a href="#" className="hover:text-sidebar-primary">Trust & Safety</a></li>
          <li><a href="#" className="hover:text-sidebar-primary">Terms & Privacy</a></li>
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
