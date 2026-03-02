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
import NotFound from "./pages/NotFound";

// TMC Pages
import SupplierManagement from "./pages/tmc/SupplierManagement";
import ClientManagement from "./pages/tmc/ClientManagement";
import OutboundManagement from "./pages/tmc/OutboundManagement";
import SystemSettings from "./pages/tmc/SystemSettings";

// Hotel Pages
import HotelOnboardingSetup from "./pages/hotel/OnboardingSetup";
import TemplateLibrary from "./pages/hotel/TemplateLibrary";
import HotelComplianceMonitoring from "./pages/hotel/ComplianceMonitoring";
import ContractsPayment from "./pages/hotel/ContractsPayment";
import AccountManagement from "./pages/hotel/AccountManagement";
import GroupRFPQuote from "./pages/hotel/GroupRFPQuote";
import GroupQuoteReview from "./pages/hotel/GroupQuoteReview";
import RFPQuotePage from "./pages/bidding/RFPQuotePage";
import RenewalPage from "./pages/bidding/RenewalPage";
import OnboardingPage from "./pages/bidding/OnboardingPage";

// Enterprise Pages
import EnterpriseDashboard from "./pages/enterprise/Dashboard";
import EnterpriseProjectManagement from "./pages/enterprise/ProjectManagement";
import EnterpriseCreateProject from "./pages/enterprise/CreateProject";
import EnterpriseProjectDetail from "./pages/enterprise/ProjectDetail";
import HotelRecommendation from "./pages/enterprise/HotelRecommendation";
import EnterpriseContractManagement from "./pages/enterprise/ContractManagement";
import EnterpriseComplianceMonitoring from "./pages/enterprise/ComplianceMonitoring";
import OrganizationManagement from "./pages/enterprise/OrganizationManagement";
import AgreementHotels from "./pages/enterprise/AgreementHotels";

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
            <Route path="/suppliers" element={<SupplierManagement />} />
            <Route path="/clients" element={<ClientManagement />} />
            <Route path="/outbound" element={<OutboundManagement />} />
            <Route path="/settings" element={<SystemSettings />} />
            
            {/* Hotel Routes */}
            <Route path="/onboarding-setup" element={<HotelOnboardingSetup />} />
            <Route path="/bidding" element={<BiddingManagement />} />
            <Route path="/bidding/rfp-quote" element={<RFPQuotePage />} />
            <Route path="/bidding/renewal" element={<RenewalPage />} />
            <Route path="/bidding/onboarding" element={<OnboardingPage />} />
            <Route path="/templates" element={<TemplateLibrary />} />
            <Route path="/compliance" element={<HotelComplianceMonitoring />} />
            <Route path="/contracts" element={<ContractsPayment />} />
            <Route path="/account" element={<AccountManagement />} />
            <Route path="/hotel/group-rfp" element={<GroupRFPQuote />} />
            <Route path="/hotel/group-review" element={<GroupQuoteReview />} />
            
            {/* Enterprise Routes */}
            <Route path="/enterprise" element={<EnterpriseDashboard />} />
            <Route path="/enterprise/projects" element={<EnterpriseProjectManagement />} />
            <Route path="/enterprise/projects/create" element={<EnterpriseCreateProject />} />
            <Route path="/enterprise/projects/:id" element={<EnterpriseProjectDetail />} />
            <Route path="/enterprise/agreement-hotels" element={<AgreementHotels />} />
            <Route path="/recommendations" element={<HotelRecommendation />} />
            <Route path="/signing" element={<SigningManagement />} />
            <Route path="/enterprise/contracts" element={<EnterpriseContractManagement />} />
            <Route path="/monitoring" element={<EnterpriseComplianceMonitoring />} />
            <Route path="/organization" element={<OrganizationManagement />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </PortalProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
