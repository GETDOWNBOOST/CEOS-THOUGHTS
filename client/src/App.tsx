import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import PropertySearch from "@/pages/property-search";
import Valuation from "@/pages/valuation";
import PreQualification from "@/pages/pre-qualification";
import Agents from "@/pages/agents";
import PropertyDetails from "@/pages/property-details";
import Affordability from "@/pages/affordability";
import AIRecommendations from "@/pages/ai-recommendations";
import AboutUs from "@/pages/about-us";
import FireSale from "@/pages/fire-sale";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutUs} />
      <Route path="/search" component={PropertySearch} />
      <Route path="/affordability" component={Affordability} />
      <Route path="/ai-recommendations" component={AIRecommendations} />
      <Route path="/fire-sale" component={FireSale} />
      <Route path="/valuation" component={Valuation} />
      <Route path="/pre-qualification" component={PreQualification} />
      <Route path="/agents" component={Agents} />
      <Route path="/property/:id" component={PropertyDetails} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
