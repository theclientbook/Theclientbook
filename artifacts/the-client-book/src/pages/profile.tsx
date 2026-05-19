import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Navbar } from "@/components/layout/Navbar";
import { clearAuthToken, isAuthenticated } from "@/lib/auth";
import { apiFetch, redirectToLoginOnExpired } from "@/lib/apiFetch";
import { usePricing, formatPrice } from "@/lib/pricing";

interface PractitionerProfile {
  id: string;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
}

interface Subscription {
  plan: "MONTHLY" | "YEARLY";
  status: string;
}

function getInitials(name?: string | null, email?: string) {
  if (name) return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  return (email ?? "?")[0].toUpperCase();
}

export default function Profile() {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<PractitionerProfile | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) { navigate("/login"); return; }

    const opts = { onSessionExpired: redirectToLoginOnExpired };
    Promise.all([
      apiFetch(`/practitioners/me`, opts).then((r) => r.json()),
      apiFetch(`/subscriptions/me`, opts).then((r) => r.json()).catch(() => null),
    ]).then(([profileRes, subRes]) => {
      if (profileRes?.data) setUser(profileRes.data);
      if (subRes?.data) setSubscription(subRes.data);
    });
  }, [navigate]);

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);
    if (newPassword !== confirmPassword) { setPasswordError("Passwords do not match."); return; }
    setIsSaving(true);
    try {
      const res = await apiFetch(`/practitioners/me/password`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
        onSessionExpired: redirectToLoginOnExpired,
      });
      const json = await res.json();
      if (!res.ok) { setPasswordError(json.message ?? "Failed to change password."); return; }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSuccess(true);
    } catch {
      setPasswordError("Network error. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await apiFetch(`/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
      skipAuth: true,
    }).catch(() => {});
    clearAuthToken();
    navigate("/login");
  };

  const planLabel = subscription?.plan === "YEARLY" ? "Yearly Plan" : subscription?.plan === "MONTHLY" ? "Monthly Plan" : null;
  const { pricing } = usePricing();
  const planPrice = subscription?.plan === "YEARLY"
    ? `${formatPrice(pricing.yearlyPrice, pricing.currency)}/year`
    : subscription?.plan === "MONTHLY"
      ? `${formatPrice(pricing.monthlyPrice, pricing.currency)}/month`
      : null;
  const statusLabel = subscription?.status === "ACTIVE" ? "Active" : subscription?.status === "TRIAL" ? "Trial" : subscription?.status ?? null;

  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-12 pt-32">

        {/* Profile Header */}
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-[#C2A3A3] flex items-center justify-center text-white text-2xl font-brand shrink-0 select-none">
            {getInitials(user?.name, user?.email)}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-brand text-xl font-medium text-[#4A4A4A] truncate">
              {user?.name ?? user?.email ?? "—"}
            </p>
            <p className="text-muted-foreground text-sm truncate">
              {user?.email}
            </p>
          </div>

        </div>

        {/* My Subscription */}
        <section className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
          <h2 className="font-brand font-medium text-[#4A4A4A] mb-4">
            My Subscription
          </h2>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              {planLabel ? (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-[#4A4A4A]">{planLabel}</span>
                    {statusLabel && (
                      <span className="bg-green-100 text-green-700 rounded-full px-3 py-1 text-xs font-medium">
                        {statusLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-[#C2A3A3] font-medium text-sm">{planPrice}</p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">No active subscription</p>
              )}
            </div>

          </div>
        </section>

        {/* Change Password */}
        <section className="bg-white rounded-2xl p-6 mt-4 shadow-sm">
          <h2 className="font-brand font-medium text-[#4A4A4A] mb-4">
            Change Password
          </h2>

          <form onSubmit={handleSavePassword} className="flex flex-col gap-3">
            <PasswordInput
              placeholder="Current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="h-12 rounded-xl"
            />
            <PasswordInput
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="h-12 rounded-xl"
            />
            <PasswordInput
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="h-12 rounded-xl"
            />

            {passwordError && <p className="text-xs text-red-500">{passwordError}</p>}
            {passwordSuccess && <p className="text-xs text-green-600">Password changed successfully.</p>}

            <div className="flex justify-end mt-1">
              <Button
                type="submit"
                disabled={isSaving || (!!newPassword && newPassword !== confirmPassword)}
                className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-6"
              >
                {isSaving ? "Saving…" : "Save password"}
              </Button>
            </div>
          </form>
        </section>

        {/* Danger zone */}
        <div className="mt-4 flex justify-start">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="text-red-500 border-red-200 rounded-full hover:bg-red-50 hover:border-red-300"
          >
            Log out
          </Button>
        </div>

      </div>
    </div>
  );
}
