import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

export default function SignUpCheckEmail() {
  const email = new URLSearchParams(window.location.search).get("email") ?? "";

  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <Mail size={56} className="text-[#C2A3A3]" />
        </div>
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-2">Check your email</h1>
        <p className="text-muted-foreground text-sm mb-8">
          We sent a verification code to <span className="font-medium text-[#4A4A4A]">{email}</span>
        </p>

        <Link href={`/signup/verify-code?email=${encodeURIComponent(email)}`}>
          <Button className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full h-12 text-base w-full">
            Enter the code
          </Button>
        </Link>

        <p className="text-sm text-muted-foreground mt-6">
          Didn't receive it?{" "}
          <button
            type="button"
            className="text-[#C2A3A3] font-medium hover:underline"
            onClick={() => {
              // TODO: POST /auth/resend-verification { email }
            }}
          >
            Resend code
          </button>
        </p>
      </div>
    </main>
  );
}
