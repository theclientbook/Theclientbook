import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "@/components/ui/PasswordInput";

export default function SignUp() {
  const [, navigate] = useLocation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [readPrivacy, setReadPrivacy] = useState(false);
  const [confirmController, setConfirmController] = useState(false);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      setError("Password must include uppercase, lowercase, and a number.");
      return;
    }
    if (!agreeTerms || !readPrivacy || !confirmController) {
      setError("Please accept all three agreements to continue.");
      return;
    }
    setIsPending(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          confirmPassword,
          firstName: firstName || undefined,
          name: firstName && lastName ? `${firstName} ${lastName}` : firstName || undefined,
          termsAccepted: true,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Registration failed. Please try again.");
        return;
      }
    } catch {
      setError("Network error. Please check your connection.");
      return;
    } finally {
      setIsPending(false);
    }
    if (firstName) sessionStorage.setItem("signup_first_name", firstName);
    navigate(`/signup/check-email?email=${encodeURIComponent(email)}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      {/* Shared <Navbar/> rendered by App.tsx router (Odoo #1438) */}

      {/* Content */}
      <main className="flex items-start justify-center px-4 py-10 min-h-[calc(100vh-4rem)]">
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e4e4] p-8 sm:p-10 w-full max-w-lg">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Home
          </Link>

          {/* Heading */}
          <h1 className="text-[28px] font-semibold text-[#4A4A4A] leading-tight mb-1">
            Create your account
          </h1>
          <p className="text-sm text-[#9a9a9a] mb-7">
            Free to start. No credit card required.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* First name */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                type="text"
                placeholder="Olivia"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-11 rounded-xl border-[#e8e4e4]"
              />
            </div>

            {/* Last name */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="lastName">Last name</Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Schumann"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-11 rounded-xl border-[#e8e4e4]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-xl border-[#e8e4e4]"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Password</Label>
              <PasswordInput
                id="password"
                required
                placeholder="Min. 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-xl border-[#e8e4e4]"
              />
            </div>

            {/* Confirm password */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <PasswordInput
                id="confirmPassword"
                required
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-11 rounded-xl border-[#e8e4e4]"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {/* Terms — three mandatory acceptances (Odoo #2425) */}
            <div className="flex items-start gap-2.5">
              <Checkbox
                id="terms"
                checked={agreeTerms}
                onCheckedChange={(v) => setAgreeTerms(v === true)}
                className="mt-0.5 border-[#C2A3A3] data-[state=checked]:bg-[#C2A3A3] data-[state=checked]:border-[#C2A3A3]"
              />
              <Label htmlFor="terms" className="text-xs text-[#9a9a9a] leading-relaxed font-normal cursor-pointer">
                I agree to the{" "}
                <a href="/terms" className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]">
                  Terms of Service
                </a>
                .
              </Label>
            </div>

            <div className="flex items-start gap-2.5">
              <Checkbox
                id="privacy"
                checked={readPrivacy}
                onCheckedChange={(v) => setReadPrivacy(v === true)}
                className="mt-0.5 border-[#C2A3A3] data-[state=checked]:bg-[#C2A3A3] data-[state=checked]:border-[#C2A3A3]"
              />
              <Label htmlFor="privacy" className="text-xs text-[#9a9a9a] leading-relaxed font-normal cursor-pointer">
                I have read the{" "}
                <a href="/privacy" className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]">
                  Privacy Policy
                </a>
                .
              </Label>
            </div>

            <div className="flex items-start gap-2.5">
              <Checkbox
                id="controller"
                checked={confirmController}
                onCheckedChange={(v) => setConfirmController(v === true)}
                className="mt-0.5 border-[#C2A3A3] data-[state=checked]:bg-[#C2A3A3] data-[state=checked]:border-[#C2A3A3]"
              />
              <Label htmlFor="controller" className="text-xs text-[#9a9a9a] leading-relaxed font-normal cursor-pointer">
                I confirm that I am the Data Controller for the client information I upload and that I have obtained all necessary consents and lawful bases required under applicable data protection laws.
              </Label>
            </div>

            {/* Data Processing Agreement notice */}
            <p className="text-xs text-[#9a9a9a] leading-relaxed">
              By creating an account, you also agree to our{" "}
              <a href="/dpa" className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]">
                Data Processing Agreement
              </a>
              , which forms part of our Terms of Service.
            </p>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isPending || !agreeTerms || !readPrivacy || !confirmController}
              className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-xl h-12 text-sm font-medium mt-1 w-full gap-2"
            >
              {isPending ? "Creating account…" : (
                <>
                  Create account
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          {/* Login link */}
          <p className="text-sm text-center text-[#9a9a9a] mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#C2A3A3] font-medium hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
