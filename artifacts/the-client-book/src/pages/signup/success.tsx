import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

const STEPS = [
  {
    title: "Download the app",
    desc: "The client book is a mobile-only app — available on iOS and Android.",
  },
  {
    title: "Sign in with your account",
    desc: "Use the email and password you just created to log in.",
  },
  {
    title: "Start managing your clients",
    desc: "Add clients, book appointments, and track everything in one place.",
  },
];

// iOS: TestFlight public invite link (Olivia Staging group).
// Android: Google Drive folder "Olivia Mobile Builds" (anyone-with-link, viewer).
// Firebase App Distribution is no longer used for either platform — see
// `~/.claude/shared-context/memories/olivia/feedback_build_distribute_2026_05_28.md`.
// TODO(#1382): replace APP_STORE_URL once anh enables the TestFlight public
// link (App Store Connect → Olivia Staging → TestFlight → group → Public
// Link toggle) after build 20 finishes processing.
const APP_STORE_URL = "https://testflight.apple.com/join/TODO";
const PLAY_STORE_URL = "https://drive.google.com/drive/folders/1vI9TAUDnSSLoxbbawBgpx-c-09_KpQ61";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.42 2.16-1.26 3.05-.98 1.05-2.18 1.66-3.42 1.55-.16-1.12.4-2.27 1.21-3.13.9-.96 2.42-1.62 3.47-1.47zM21.5 17.5c-.62 1.43-.92 2.07-1.72 3.33-1.12 1.76-2.7 3.95-4.66 3.97-1.74.02-2.19-1.12-4.55-1.1-2.36.01-2.86 1.12-4.6 1.1-1.96-.02-3.45-2-4.57-3.76C-.83 17.65-1.18 13-.07 10.27c.79-1.94 2.04-3.07 3.41-3.09 1.71-.03 3.31 1.16 4.36 1.16 1.04 0 3.01-1.43 5.07-1.22.86.04 3.27.35 4.82 2.61-4.23 2.31-3.55 8.36 3.91 7.77z"/>
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z"/>
      <path d="m13.792 12 3.305-3.305-12.18-7.005a.998.998 0 0 0-.308-.107L13.792 12z"/>
      <path d="m17.097 15.305-3.305-3.305-9.18 9.418a.998.998 0 0 0 .306-.105L17.097 15.305z"/>
      <path d="M20.16 10.81 17.1 9.05l-3.31 2.95 3.31 2.95 3.06-1.76a1.5 1.5 0 0 0 0-2.38z"/>
    </svg>
  );
}

export default function SignUpSuccess() {
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    const name = sessionStorage.getItem("signup_first_name") ?? "";
    setFirstName(name);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F6F4]">
      {/* Shared <Navbar/> rendered by App.tsx router (Odoo #1438) */}

      {/* Content */}
      <main className="flex items-start justify-center px-4 py-10 min-h-[calc(100vh-4rem)]">
        <div
          className="bg-white border border-[#e8e3e3] rounded-[20px] w-full max-w-[560px] px-[56px] pt-[48px] pb-[48px]"
          style={{ boxShadow: "0px 8px 24px rgba(74,74,74,0.1), 0px 2px 4px rgba(74,74,74,0.06)" }}
        >
          {/* Heading */}
          <h1 className="text-[26px] font-bold text-[#4a4a4a] leading-[31.2px] mb-2">
            You&apos;re all set!
          </h1>
          <p className="text-[13px] text-[#7a7a7a] leading-[20.8px] mb-5">
            {firstName ? (
              <>Welcome, <span className="font-bold text-[#4a4a4a]">{firstName}</span>. Your account is verified.</>
            ) : (
              <>Welcome. Your account is verified.</>
            )}
          </p>

          {/* Steps */}
          <div className="bg-[#f7f6f4] rounded-[12px] p-4 flex flex-col gap-3">
            {STEPS.map((step, i) => (
              <div key={step.title}>
                <div className="flex gap-3 items-start">
                  <div className="shrink-0 size-6 rounded-full bg-[#c2a3a3] flex items-center justify-center">
                    <span className="text-white text-[11px] font-bold leading-none">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#4a4a4a] leading-[16.4px]">
                      {step.title}
                    </p>
                    <p className="text-[12px] font-normal text-[#9e9e9e] leading-[18px] mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="h-px bg-[#e8e3e3] mt-3" />
                )}
              </div>
            ))}
          </div>

          {/* Store buttons */}
          <div className="flex gap-3 mt-6">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-[46px] bg-[#4a4a4a] hover:bg-[#3a3a3a] transition-colors rounded-[10px] flex items-center gap-2.5 px-5 text-white"
            >
              <AppleIcon />
              <div className="flex flex-col leading-none">
                <span className="text-[9px] font-normal opacity-65">Download on the</span>
                <span className="text-[13px] font-semibold leading-[16.9px] mt-1">App Store</span>
              </div>
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-[46px] bg-[#4a4a4a] hover:bg-[#3a3a3a] transition-colors rounded-[10px] flex items-center gap-2.5 px-5 text-white"
            >
              <PlayStoreIcon />
              <div className="flex flex-col leading-none">
                <span className="text-[9px] font-normal opacity-65">Get it on</span>
                <span className="text-[13px] font-semibold leading-[16.9px] mt-1">Google Play</span>
              </div>
            </a>
          </div>

          {/* Back to home */}
          <div className="flex justify-center mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#9e9e9e] hover:text-[#4a4a4a] transition-colors"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
