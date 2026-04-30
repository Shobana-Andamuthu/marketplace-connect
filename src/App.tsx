import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationProvider } from "@/context/NotificationContext";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

import Home from "./pages/Home";
import ProductsList from "./pages/ProductsList";
import ProductDetail from "./pages/ProductDetail";
import SellerProfile from "./pages/SellerProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";
import SellOnboarding from "./pages/SellOnboarding";
import About from "./pages/info/About";
import Exporters from "./pages/Exporters";
import Contact from "./pages/info/Contact";
import Legal from "./pages/info/Legal";

import SellerOverview from "./pages/dashboards/SellerOverview";
import SellerProducts from "./pages/dashboards/SellerProducts";
import SellerLeads from "./pages/dashboards/SellerLeads";
import BuyerOverview from "./pages/dashboards/BuyerOverview";
import BuyerInterested from "./pages/dashboards/BuyerInterested";
import BuyerInquiries from "./pages/dashboards/BuyerInquiries";
import AdminOverview from "./pages/dashboards/AdminOverview";
import AdminUsers from "./pages/dashboards/AdminUsers";
import AdminProducts from "./pages/dashboards/AdminProducts";
import AdminCategories from "./pages/dashboards/AdminCategories";
import AdminLeads from "./pages/dashboards/AdminLeads";
import AdminReports from "./pages/dashboards/AdminReports";
import AdminNotifications from "./pages/dashboards/AdminNotifications";

import ExporterOverview from "./pages/dashboards/ExporterOverview";
import ExporterLeads from "./pages/dashboards/ExporterLeads";
import ExporterProducts from "./pages/dashboards/ExporterProducts";
import ExporterProfile from "./pages/dashboards/ExporterProfile";

import SellerAnalytics from "./pages/dashboards/SellerAnalytics";
import SellerSettings from "./pages/dashboards/SellerSettings";
import SellerSubscription from "./pages/dashboards/SellerSubscription";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <NotificationProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public site */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductsList />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/sellers/:id" element={<SellerProfile />} />
                <Route path="/sell" element={<Register />} />
                <Route path="/exporters" element={<Exporters />} />
                <Route path="/export" element={<Exporters />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/terms" element={<Legal />} />
                <Route path="/privacy" element={<Legal />} />
                <Route path="/help" element={<Legal />} />
                <Route path="/trust-safety" element={<Legal />} />
                <Route path="/careers" element={<Legal />} />
              </Route>

              {/* Seller onboarding (no public layout) */}
              <Route path="/sell-onboarding" element={<SellOnboarding />} />

              {/* Auth */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Seller dashboard */}
              <Route element={<DashboardLayout role="seller" />}>
                <Route path="/seller" element={<SellerOverview />} />
                <Route path="/seller/products" element={<SellerProducts />} />
                <Route path="/seller/leads" element={<SellerLeads />} />
                <Route path="/seller/messages" element={<Chat />} />
                <Route path="/seller/analytics" element={<SellerAnalytics />} />
                <Route path="/seller/subscription" element={<SellerSubscription />} />
                <Route path="/seller/profile" element={<SellerSettings />} />
              </Route>

              {/* Buyer dashboard */}
              <Route element={<DashboardLayout role="buyer" />}>
                <Route path="/buyer" element={<BuyerOverview />} />
                <Route path="/buyer/interested" element={<BuyerInterested />} />
                <Route path="/buyer/inquiries" element={<BuyerInquiries />} />
                <Route path="/buyer/messages" element={<Chat />} />
              </Route>

              {/* Admin dashboard */}
              <Route element={<DashboardLayout role="admin" />}>
                <Route path="/admin" element={<AdminOverview />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/categories" element={<AdminCategories />} />
                <Route path="/admin/leads" element={<AdminLeads />} />
                <Route path="/admin/reports" element={<AdminReports />} />
                <Route path="/admin/notifications" element={<AdminNotifications />} />
              </Route>

              {/* Exporter dashboard */}
              <Route element={<DashboardLayout role="exporter" />}>
                <Route path="/exporter" element={<ExporterOverview />} />
                <Route path="/exporter/leads" element={<ExporterLeads />} />
                <Route path="/exporter/products" element={<ExporterProducts />} />
                <Route path="/exporter/profile" element={<ExporterProfile />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </NotificationProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
