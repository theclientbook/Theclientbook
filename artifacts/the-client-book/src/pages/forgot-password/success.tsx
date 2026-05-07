import { Link } from "wouter";
import { ArrowLeft, Smartphone } from "lucide-react";

export default function ForgotPasswordSuccess() {
  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      <header className="bg-[#F7F6F4] border-b border-[#e8e4e4] px-6 h-16 flex items-center">
        <Link href="/" className="flex items-center select-none">
          <span className="text-lg tracking-tight">
            <span className="text-[#4A4A4A] font-normal">the </span>
            <span className="text-[#C2A3A3] font-semibold">client</span>
            <span className="text-[#4A4A4A] font-normal"> book</span>
          </span>
        </Link>
      </header>

      <main className="flex items-center justify-center px-4 min-h-[calc(100vh-4rem)]">
        <div className="bg-white rounded-3xl shadow-md p-8 sm:p-10 w-full max-w-[480px]">
          <h1 className="text-[26px] font-bold text-[#3a3a3a] leading-tight mb-2">
            Password updated
          </h1>
          <p className="text-sm text-[#9a9a9a] mb-6">
            Your password has been changed successfully.
          </p>

          <div className="flex items-start gap-4 bg-[#F7F6F4] rounded-2xl px-5 py-4">
            <div className="shrink-0 w-9 h-9 rounded-xl bg-[#EDE6E6] flex items-center justify-center mt-0.5">
              <Smartphone size={18} className="text-[#C2A3A3]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#3a3a3a] mb-1">
                Open the app to sign in
              </p>
              <p className="text-[13px] text-[#9a9a9a] leading-relaxed">
                The client book is mobile-only. Open the app and use your email and new password to log in.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 text-sm text-[#9a9a9a] hover:text-[#4A4A4A] transition-colors mt-7 w-full"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
