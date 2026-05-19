import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/PasswordInput";

export default function SignUp() {
  const [, navigate] = useLocation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
      {/* Header */}
      <header className="bg-[#F7F6F4] border-b border-[#e8e4e4] px-6 h-16 flex items-center">
        <Link href="/" className="flex items-center select-none">
          <span className="text-lg tracking-tight">
            <span className="text-[#4A4A4A] font-normal">the </span>
            <span className="text-[#C2A3A3] font-semibold">client</span>
            <span className="text-[#4A4A4A] font-normal"> book</span>
          </span>
        </Link>
      </header>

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

            {/* Terms */}
            <p className="text-xs text-[#9a9a9a] leading-relaxed">
              By creating an account you agree to our{" "}
              <a href="/terms" className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="/privacy" className="text-[#4A4A4A] underline underline-offset-2 hover:text-[#C2A3A3]">
                Privacy Policy
              </a>
              .
            </p>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isPending}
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
