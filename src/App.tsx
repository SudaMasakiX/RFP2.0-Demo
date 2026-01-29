import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PortalProvider } from "@/contexts/PortalContext";
import Index from "./pages/Index";
import ProjectCenter from "./pages/ProjectCenter";
import BiddingManagement from "./pages/BiddingManagement";
import SigningManagement from "./pages/SigningManagement";
import TemplateLibrary from "./pages/hotel/TemplateLibrary";
import ComplianceMonitoring from "./pages/hotel/ComplianceMonitoring";
import ContractsPayment from "./pages/hotel/ContractsPayment";
import AccountManagement from "./pages/hotel/AccountManagement";
import NotFound from "./pages/NotFound";
import RFPQuotePage from "./pages/bidding/RFPQuotePage";
import RenewalPage from "./pages/bidding/RenewalPage";
import OnboardingPage from "./pages/bidding/OnboardingPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <PortalProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* TMC Routes */}
            <Route path="/projects" element={<ProjectCenter />} />
            {/* Hotel Routes */}
            <Route path="/bidding" element={<BiddingManagement />} />
            <Route path="/bidding/rfp-quote" element={<RFPQuotePage />} />
            <Route path="/bidding/renewal" element={<RenewalPage />} />
            <Route path="/bidding/onboarding" element={<OnboardingPage />} />
            <Route path="/templates" element={<TemplateLibrary />} />
            <Route path="/compliance" element={<ComplianceMonitoring />} />
            <Route path="/contracts" element={<ContractsPayment />} />
            <Route path="/account" element={<AccountManagement />} />
            {/* Enterprise Routes */}
            <Route path="/signing" element={<SigningManagement />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </PortalProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
