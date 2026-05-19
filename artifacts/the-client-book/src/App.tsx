import { Switch, Route, Router as WouterRouter } from "wouter";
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

function Router() {
  return (
    <Switch>
      {/* Auth & account pages — no shared Navbar/Footer (each manages its own layout) */}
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

      {/* Client-facing form fill (entered via emailed link, no app required) */}
      <Route path="/forms/fill" component={FormFill} />
      <Route path="/forms/fill/success" component={FormFillSuccess} />

      {/* Public marketing pages — shared Navbar + Footer */}
      <Route>
        {() => (
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <div className="flex-1 flex flex-col">
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/pricing" component={Pricing} />
                <Route path="/about" component={About} />
                <Route path="/faq" component={FAQ} />
                <Route component={NotFound} />
              </Switch>
            </div>
            <Footer />
          </div>
        )}
      </Route>
    </Switch>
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
