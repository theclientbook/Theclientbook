import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SignUpSuccess() {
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
          {/* Success icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#f5efef] flex items-center justify-center">
              <CheckCircle2 size={36} className="text-[#C2A3A3]" strokeWidth={1.5} />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-[26px] font-bold text-[#4A4A4A] leading-tight mb-2 text-center">
            You're all set!
          </h1>
          <p className="text-[13px] text-[#7a7a7a] text-center mb-8 leading-relaxed">
            Your account has been verified. Download the app to start managing your clients.
          </p>

          {/* App store buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <Button
              variant="outline"
              className="flex-1 rounded-xl h-12 border-[#e8e4e4] text-[#4A4A4A] hover:bg-[#F7F6F4] text-sm font-medium"
            >
              Download on the App Store
            </Button>
            <Button
              variant="outline"
              className="flex-1 rounded-xl h-12 border-[#e8e4e4] text-[#4A4A4A] hover:bg-[#F7F6F4] text-sm font-medium"
            >
              Get it on Google Play
            </Button>
          </div>

          {/* Back to home */}
          <p className="text-center">
            <Link
              href="/"
              className="text-[13px] text-[#9a9a9a] hover:text-[#C2A3A3] transition-colors"
            >
              Back to home
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
