import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import HomePage from "./pages/HomePage";
import TextAnalysisPage from "./pages/TextAnalysisPage";
import VoiceAnalysisPage from "./pages/VoiceAnalysisPage";
import SocialMediaPage from "./pages/SocialMediaPage";
import AnalyticsDashboardPage from "./pages/AnalyticsDashboardPage";
import InsightsPage from "./pages/InsightsPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/text-analysis" element={<TextAnalysisPage />} />
            <Route path="/voice-analysis" element={<VoiceAnalysisPage />} />
            <Route path="/social-media" element={<SocialMediaPage />} />
            <Route path="/analytics" element={<AnalyticsDashboardPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
