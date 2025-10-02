import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import BusinessLayout from "./pages/business/BusinessLayout";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminRidersPage from "./pages/admin/AdminRidersPage";
import AdminAgentsPage from "./pages/admin/AdminAgentsPage";
import AdminTransactionsPage from "./pages/admin/AdminTransactionsPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import AdminMessagesPage from "./pages/admin/AdminMessagesPage";
import AdminInventoryPage from "./pages/admin/AdminInventoryPage";
import AdminUserDetailsPage from "./pages/admin/AdminUserDetailsPage";
import BusinessDashboardPage from "./pages/business/BusinessDashboardPage";
import BusinessOrdersPage from "./pages/business/BusinessOrdersPage";
import BusinessInventoryPage from "./pages/business/BusinessInventoryPage";
import BusinessAnalyticsPage from "./pages/business/BusinessAnalyticsPage";
import BusinessSettingsPage from "./pages/business/BusinessSettingsPage";
import AgentLogin from "./pages/auth/AgentLogin";
import AgentSignup from "./pages/auth/AgentSignup";
import AgentForgotPassword from "./pages/auth/AgentForgotPassword";
import AdminLogin from "./pages/auth/AdminLogin";
import BusinessLogin from "./pages/auth/BusinessLogin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Authentication Routes */}
          <Route path="/auth/agent/login" element={<AgentLogin />} />
          <Route path="/auth/agent/signup" element={<AgentSignup />} />
          <Route path="/auth/agent/forgot-password" element={<AgentForgotPassword />} />
          <Route path="/auth/admin/login" element={<AdminLogin />} />
          <Route path="/auth/business/login" element={<BusinessLogin />} />
          
          <Route path="/business" element={<BusinessLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<BusinessDashboardPage />} />
            <Route path="orders" element={<BusinessOrdersPage />} />
            <Route path="inventory" element={<BusinessInventoryPage />} />
            <Route path="analytics" element={<BusinessAnalyticsPage />} />
            <Route path="settings" element={<BusinessSettingsPage />} />
          </Route>
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="users/:id" element={<AdminUserDetailsPage />} />
            <Route path="riders" element={<AdminRidersPage />} />
            <Route path="agents" element={<AdminAgentsPage />} />
            <Route path="inventory" element={<AdminInventoryPage />} />
            <Route path="transactions" element={<AdminTransactionsPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
