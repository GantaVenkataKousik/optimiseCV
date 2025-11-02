import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ResumeEditor from "./pages/ResumeEditor";
import NewResumeEditor from "./pages/NewResumeEditor";
import FlowCVEditor from "./pages/FlowCVEditor";
import FlowCVEditorMinimal from "./pages/FlowCVEditorMinimal";
import FlowCVEditorTest from "./pages/FlowCVEditorTest";
import ProfessionalFlowCVEditor from "./pages/ProfessionalFlowCVEditor";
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
          <Route path="/editor" element={<ResumeEditor />} />
          <Route path="/editor-new" element={<NewResumeEditor />} />
          <Route path="/flowcv" element={<ProfessionalFlowCVEditor />} />
          <Route path="/flowcv-minimal" element={<FlowCVEditorMinimal />} />
          <Route path="/flowcv-full" element={<FlowCVEditor />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
