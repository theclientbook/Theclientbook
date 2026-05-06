import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function ForgotPasswordSuccess() {
  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
        <CheckCircle2 size={56} className="text-[#C2A3A3] mx-auto mb-6" />
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-2">Password updated!</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Your password has been successfully reset. You can now sign in with your new password.
        </p>

        <Link href="/login">
          <Button className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base w-full">
            Back to login
          </Button>
        </Link>

        <p className="text-sm text-muted-foreground mt-4">
          <Link href="/" className="text-[#C2A3A3] hover:underline">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
