import { Outlet, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Home, MessageSquare, PlusCircle, Settings, User } from "lucide-react";
import { PostRequirementModal } from "../PostRequirementModal";

export const PublicLayout = () => {
  const [reqModal, setReqModal] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0 relative">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      
      {/* Sticky Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-50 flex justify-around items-center h-16">
        <Link to="/" className={`flex flex-col items-center gap-1 p-2 ${location.pathname === '/' ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </Link>
        <Link to="/chat" className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-primary">
          <MessageSquare className="w-5 h-5" />
          <span className="text-[10px]">Messages</span>
        </Link>
        <div className="relative -top-5">
          <button 
            onClick={() => setReqModal(true)}
            className="bg-accent text-accent-foreground rounded-full p-4 shadow-lg shadow-accent/40 flex flex-col items-center justify-center animate-bounce-soft"
          >
            <PlusCircle className="w-6 h-6" />
          </button>
          <span className="text-[10px] text-accent font-bold absolute -bottom-4 w-full text-center whitespace-nowrap -ml-2">Post Req</span>
        </div>
        <Link to="/products" className={`flex flex-col items-center gap-1 p-2 ${location.pathname === '/products' ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
          <Settings className="w-5 h-5" />
          <span className="text-[10px]">Products</span>
        </Link>
        <Link to="/login" className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-primary">
          <User className="w-5 h-5" />
          <span className="text-[10px]">Account</span>
        </Link>
      </div>

      <PostRequirementModal open={reqModal} onClose={() => setReqModal(false)} />
    </div>
  );
};
