import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function SignUpSuccess() {
  return (
    <main className="min-h-screen bg-[#F7F6F4] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
        <CheckCircle2 size={64} className="text-[#C2A3A3] mx-auto mb-6" />
        <h1 className="font-brand text-2xl font-medium text-[#4A4A4A] mb-2">You're all set!</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Your account has been verified. Download the app to get started.
        </p>

        <div className="flex gap-3 justify-center mb-6">
          <Button variant="outline" className="rounded-full border-[#C2A3A3] text-[#C2A3A3] hover:bg-[#F7F6F4] flex-1">
            App Store
          </Button>
          <Button variant="outline" className="rounded-full border-[#C2A3A3] text-[#C2A3A3] hover:bg-[#F7F6F4] flex-1">
            Google Play
          </Button>
        </div>

        <Link href="/" className="text-sm text-muted-foreground hover:text-[#C2A3A3] transition-colors">
          Back to home
        </Link>
      </div>
    </main>
  );
}
