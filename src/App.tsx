import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Proof from "@/pages/Proof";
import { Route, Router as BaseRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./Home";
import Admin from "@/pages/Admin";
import Course from "@/pages/Course";
import Prompts from "@/pages/Prompts";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/course" component={Course} />
      <Route path="/prompts" component={Prompts} />
      <Route path="/admin" component={Admin} />
      <Route path="/proof" component={Proof} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <BaseRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </BaseRouter>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
