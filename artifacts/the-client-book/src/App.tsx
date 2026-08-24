import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();
import NotFound from "@/pages/not-found";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import Home from "@/pages/home";
import Pricing from "@/pages/pricing";
import About from "@/pages/about";
import FAQ from "@/pages/faq";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import Dpa from "@/pages/dpa";

import Login from "@/pages/login";

import SignUp from "@/pages/signup/index";
import SignUpCheckEmail from "@/pages/signup/check-email";
import SignUpVerifyCode from "@/pages/signup/verify-code";
import SignUpSuccess from "@/pages/signup/success";

import ForgotPassword from "@/pages/forgot-password/index";
import ForgotPasswordNewPassword from "@/pages/forgot-password/new-password";
import ForgotPasswordSuccess from "@/pages/forgot-password/success";

import SubscriptionMonthly from "@/pages/subscription/monthly";
import SubscriptionYearly from "@/pages/subscription/yearly";
import PaymentSuccess from "@/pages/payment/success";

import FormFill from "@/pages/forms/fill";
import FormFillSuccess from "@/pages/forms/success";

// Routes that should NOT show the shared homepage Navbar — embedded /
// no-chrome flows entered via emailed links where the topbar would be
// distracting and the user is not browsing the marketing site.
const NO_NAVBAR_ROUTES = ['/forms/fill', '/forms/fill/success'];

// Marketing routes that render hero/sections flush under the Navbar (homepage
// has its own top spacing inside each section, so the wrapper must NOT add
// pt-20 or the hero gets pushed down).
const MARKETING_ROUTES = ['/', '/pricing', '/about', '/faq'];

function Router() {
  const [location] = useLocation();
  const hideNavbar = NO_NAVBAR_ROUTES.some((p) => location === p || location.startsWith(p + '/'));

  if (hideNavbar) {
    return (
      <Switch>
        <Route path="/forms/fill" component={FormFill} />
        <Route path="/forms/fill/success" component={FormFillSuccess} />
      </Switch>
    );
  }

  // Every other route shares the homepage Navbar so the topbar is identical
  // across marketing AND auth/account pages (Odoo #1438). Auth/account pages
  // need pt-20 because their single-card layout would otherwise sit under the
  // fixed Navbar; marketing pages keep their own spacing.
  const isMarketing = MARKETING_ROUTES.includes(location);

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip">
      <Navbar />
      <div className={`flex-1 flex flex-col ${isMarketing ? '' : 'pt-20'}`}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/about" component={About} />
          <Route path="/faq" component={FAQ} />
          <Route path="/terms" component={Terms} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/dpa" component={Dpa} />

          <Route path="/login" component={Login} />

          <Route path="/signup" component={SignUp} />
          <Route path="/signup/check-email" component={SignUpCheckEmail} />
          <Route path="/signup/verify-code" component={SignUpVerifyCode} />
          <Route path="/signup/success" component={SignUpSuccess} />

          <Route path="/forgot-password" component={ForgotPassword} />
          <Route path="/forgot-password/new-password" component={ForgotPasswordNewPassword} />
          <Route path="/forgot-password/success" component={ForgotPasswordSuccess} />
          {/* /reset-password is where the backend email link lands (?token=...&id=...) */}
          <Route path="/reset-password" component={ForgotPasswordNewPassword} />

          <Route path="/subscription/monthly" component={SubscriptionMonthly} />
          <Route path="/subscription/yearly" component={SubscriptionYearly} />
          <Route path="/payment/success" component={PaymentSuccess} />

          <Route component={NotFound} />
        </Switch>
      </div>
      {isMarketing && <Footer />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
