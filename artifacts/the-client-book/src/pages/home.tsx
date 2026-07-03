import { useState } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, Users, Image as ImageIcon, Bell, CheckCircle2 } from "lucide-react";
import splashImg from "@assets/hero-splash.jpeg";
import profileImg from "@assets/hero-profile.jpeg";
import appIconImg from "@assets/03592303-985F-4457-BED8-EF0D710F657A_1776517034307.png";
import { WaitlistModal } from "@/components/WaitlistModal";
import type { WaitlistRequest } from "@workspace/api-client-react";

export default function Home() {
  const [waitlist, setWaitlist] = useState<{ open: boolean; source: WaitlistRequest["source"] }>({ open: false, source: "appstore" });

  const openWaitlist = (source: WaitlistRequest["source"]) => setWaitlist({ open: true, source });
  const closeWaitlist = () => setWaitlist((w) => ({ ...w, open: false }));

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <>
    <main className="w-full flex flex-col min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="relative w-full py-16 lg:py-24 overflow-hidden flex items-center bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#F7F6F4] rounded-full blur-3xl opacity-50 -translate-y-1/4 translate-x-1/4"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col space-y-8"
            >
              <motion.div variants={item}>
                <span className="inline-block py-1 px-3 rounded-full bg-[#F7F6F4] text-[#C2A3A3] text-sm font-medium border border-[#C2A3A3]/20 mb-4">
                  Built for Skin Specialists
                </span>
                <h1 className="text-5xl lg:text-6xl font-brand font-medium tracking-tight text-foreground leading-[1.1]">
                  Run a clinic,<br/>
                  <span className="text-[#C2A3A3] italic font-serif">not a beauty room.</span>
                </h1>
              </motion.div>

              <motion.div variants={item} className="max-w-lg">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Everything you know about your clients — in one place. No more scattered notes, paper forms, or switching between apps.
                </p>
              </motion.div>

              <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-8 h-14 text-base shadow-md shadow-[#C2A3A3]/20">
                  <Link href="/pricing">Join The Client Book</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-border hover:bg-background/50">
                  <Link href="/#features">See How It Works</Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Right — phone mockups fanned */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center items-center relative h-[370px] lg:h-[520px]"
            >
              <div className="absolute inset-0 bg-[#F7F6F4] rounded-full blur-3xl opacity-60 -z-10"></div>

              {/* Inner wrapper — scales down on mobile */}
              <div className="absolute inset-0 flex justify-center items-center scale-[0.71] lg:scale-100">

              {/* Splash phone — fanned left (behind) */}
              <div
                className="absolute"
                style={{
                  width: 220, aspectRatio: "9 / 19.5",
                  borderRadius: "2.8rem", overflow: "hidden",
                  background: "#111",
                  transform: "rotate(-9deg) translateX(-55px)",
                  transformOrigin: "bottom center",
                  zIndex: 0,
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08), 0 0 0 1px rgba(0,0,0,0.3), 0 30px 60px rgba(0,0,0,0.35), 0 8px 20px rgba(0,0,0,0.2)"
                }}
              >
                <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-center" style={{ height: 28, background: "#111" }}>
                  <div className="w-16 h-1 rounded-full bg-[#2a2a2a]" />
                </div>
                <div className="absolute inset-0 overflow-hidden" style={{ top: 28 }}>
                  <img src={splashImg} alt="Build client relationships" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                </div>
                <div className="absolute left-0 right-0 z-10 flex items-center justify-between px-5" style={{ top: 28, height: 22 }}>
                  <span className="text-[9px] font-semibold text-white">9:41</span>
                  <div className="flex items-center gap-1">
                    <svg width="10" height="7" viewBox="0 0 12 9" fill="none"><rect x="0" y="3" width="2" height="6" rx="0.5" fill="white"/><rect x="3" y="2" width="2" height="7" rx="0.5" fill="white"/><rect x="6" y="1" width="2" height="8" rx="0.5" fill="white"/><rect x="9" y="0" width="2" height="9" rx="0.5" fill="white" opacity="0.4"/></svg>
                    <svg width="10" height="7" viewBox="0 0 14 10" fill="white"><path d="M7 1.5C9.5 1.5 11.7 2.6 13.2 4.4L14 3.5C12.3 1.3 9.8 0 7 0C4.2 0 1.7 1.3 0 3.5L0.8 4.4C2.3 2.6 4.5 1.5 7 1.5Z"/><path d="M7 4.5C8.7 4.5 10.2 5.2 11.3 6.3L12.1 5.4C10.8 4.1 9 3.3 7 3.3C5 3.3 3.2 4.1 1.9 5.4L2.7 6.3C3.8 5.2 5.3 4.5 7 4.5Z"/><circle cx="7" cy="8.5" r="1.5"/></svg>
                    <svg width="18" height="7" viewBox="0 0 25 12" fill="none"><rect x="0" y="1" width="21" height="10" rx="2" stroke="white" strokeWidth="1.2"/><rect x="1.5" y="2.5" width="15" height="7" rx="1.2" fill="white"/><path d="M22 4.5V7.5C23.1 7.1 23.1 4.9 22 4.5Z" fill="white" opacity="0.4"/></svg>
                  </div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 rounded-full bg-white/30 z-20" />
              </div>

              {/* Profile phone — fanned right (front) */}
              <div
                className="absolute rounded-[2.5rem] bg-[#F7F6F4] overflow-hidden"
                style={{
                  width: 220, aspectRatio: "9 / 19.5",
                  transform: "rotate(9deg) translateX(55px)",
                  transformOrigin: "bottom center",
                  zIndex: 10,
                  border: "2.5px solid #1c1c1e",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12), 0 0 0 1px rgba(0,0,0,0.25), 0 30px 60px rgba(0,0,0,0.28), 0 8px 20px rgba(0,0,0,0.15)"
                }}
              >
                <img src={profileImg} alt="Client profile" style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }} />
              </div>

              </div>{/* end inner scale wrapper */}
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#F7F6F4] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-left max-w-2xl mx-auto mb-16">
            <p className="text-4xl md:text-5xl leading-tight mb-4">
              <span className="font-bold text-[#4A4A4A] block">Your clients.</span>
              <span className="font-normal italic text-[#C2A3A3] block">Beautifully</span>
              <span className="font-bold text-[#4A4A4A] block">organised.</span>
            </p>
            <p className="text-muted-foreground text-lg">The all-in-one CRM built for skin specialists. Manage clients, appointments, forms and tasks — all in one elegant app.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F6F4] text-[#C2A3A3] flex items-center justify-center mb-6">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Custom Forms</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Create digital consultation forms and send them to clients via email before they even arrive.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F6F4] text-[#C2A3A3] flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Client Profiles</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every client in one beautiful profile. Instantly access past notes, forms, and treatment history.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F6F4] text-[#C2A3A3] flex items-center justify-center mb-6">
                <ImageIcon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Photo Uploads</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Add and view before & after photos instantly. Keep visual progress securely tied to the client profile.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F6F4] text-[#C2A3A3] flex items-center justify-center mb-6">
                <Bell size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Reminders</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Set follow-up reminders with push notifications so you never forget to check in on a client's skin journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Mockup Showcase */}
      <section id="see-it" className="pt-32 pb-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-brand font-medium mb-4 text-foreground">
              Inside The Client Book.
            </h2>
            <p className="text-muted-foreground text-lg">
              See how your entire client workflow comes together.
            </p>
          </motion.div>
        </div>
        <div className="md:max-w-[1380px] md:mx-auto md:px-6">
          <motion.div
            className="flex items-start gap-6 md:gap-3 relative overflow-x-auto md:overflow-visible justify-start md:justify-center snap-x snap-mandatory md:snap-none scroll-px-6 px-6 md:px-0 pb-4 md:pb-2 no-scrollbar"
            style={{ WebkitOverflowScrolling: "touch" }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          >
            <div className="absolute inset-0 bg-[#F7F6F4] rounded-full blur-3xl opacity-40 -z-10"></div>
            {[
              "/images/showcase-1.png",
              "/images/showcase-2.png",
              "/images/showcase-3.png",
              "/images/showcase-4.png",
            ].map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={`The Client Book screen ${i + 1}`}
                loading="lazy"
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                className="relative flex-shrink-0 w-full h-full bg-transparent snap-center"
                style={{
                  width: "260px",
                  height: "auto",
                  maxHeight: "640px",
                  filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.16)) drop-shadow(0 8px 16px rgba(0,0,0,0.08))",
                }}
              />
            ))}
          </motion.div>
          <div className="flex md:hidden justify-center gap-2 mt-4" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-foreground/25"></span>
            ))}
          </div>
        </div>
      </section>

      {/* Why they love it */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img src="/images/about-therapist.png" alt="Therapist reviewing notes" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-border/30">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-[#F7F6F4] border-2 border-white flex items-center justify-center text-xs font-medium text-[#C2A3A3]">A</div>
                    <div className="w-8 h-8 rounded-full bg-[#C2A3A3] border-2 border-white flex items-center justify-center text-xs font-medium text-white">B</div>
                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">C</div>
                  </div>
                  <span className="text-sm font-medium">300+ Active Clients</span>
                </div>
                <p className="text-xs text-muted-foreground">All beautifully organized in one calm, secure space.</p>
              </div>
            </div>
            
            <div className="flex flex-col space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-brand font-medium mb-6 text-foreground">Build stronger relationships.<br/><span className="text-[#C2A3A3] italic font-serif">Don't rely on memory.</span></h2>
                <p className="text-lg text-muted-foreground mb-8">
                  When you truly know your clients — their skin history, their preferences, the details they mentioned in passing — you build trust. And when you build trust, you build your diary.
                </p>
                <ul className="space-y-4">
                  {[
                    "You'll never forget anything about a client again",
                    "Increase repeat bookings without chasing clients",
                    "Run your business like a clinic, not a beauty room",
                    "Everything in one place — no switching between apps"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[#C2A3A3] mr-3 shrink-0 mt-0.5" />
                      <span className="text-foreground">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#F7F6F4]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-brand font-medium text-center mb-16 text-foreground">Loved by professionals</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/30">
              <div className="flex items-center space-x-4 mb-6">
                <img src="/images/testimonial-1.png" alt="Emma W." className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-sm">Emma W.</h4>
                  <p className="text-xs text-muted-foreground">Independent Aesthetician</p>
                </div>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">
                "I used to have stacks of paper consultation forms that I'd struggle to organize. The Client Book feels like a digital version of my clinic—clean, calm, and perfectly organized."
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/30">
              <div className="flex items-center space-x-4 mb-6">
                <img src="/images/testimonial-2.png" alt="Chloe S." className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-sm">Chloe S.</h4>
                  <p className="text-xs text-muted-foreground">Skin Clinic Owner</p>
                </div>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">
                "The ability to upload before and after photos directly to a client's profile while in the treatment room has completely changed how I track progress. It's so seamless."
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/30">
              <div className="flex items-center space-x-4 mb-6">
                <img src="/images/testimonial-3.png" alt="Sarah J." className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-sm">Sarah J.</h4>
                  <p className="text-xs text-muted-foreground">Holistic Facialist</p>
                </div>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">
                "I didn't want a massive booking system. I just wanted a beautiful, secure place for my notes. The design is so minimal and feminine, it genuinely sparks joy to use."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Download / Available on Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="bg-[#F7F6F4] rounded-3xl px-8 py-12 md:px-16 flex flex-col md:flex-row items-center gap-8 md:gap-12"
          >
            {/* App icon */}
            <div className="flex-shrink-0">
              <img
                src={appIconImg}
                alt="The Client Book app icon"
                className="w-24 h-24 rounded-[1.4rem] shadow-lg"
              />
            </div>

            {/* Text + badges */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-xs font-semibold tracking-widest text-[#C2A3A3] uppercase mb-2">Now available</p>
              <h2 className="text-2xl md:text-3xl font-brand font-medium text-[#4A4A4A] mb-2">
                Take your clinic anywhere.
              </h2>
              <p className="text-muted-foreground mb-6">
                Download The Client Book on iOS or Android and manage your clients from wherever you work.
              </p>

              <div className="flex flex-col sm:flex-row items-center md:items-start gap-3">
                {/* App Store badge — official Apple spec. TODO(waitlist): swap href for openWaitlist("appstore") when relaunching waitlist gate. */}
                <a
                  href="https://testflight.apple.com/join/uxaG8WN8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  aria-label="Download on the App Store"
                >
                  <svg
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 120 40"
                    className="h-[44px] w-auto"
                  >
                    <rect width="120" height="40" rx="6" fill="#000" />
                    <rect x="0.5" y="0.5" width="119" height="39" rx="5.5" fill="none" stroke="#A6A6A6" strokeWidth="0.5" />
                    <path fill="#fff" d="M26.18 19.65c-.02-2.04 1.67-3.02 1.74-3.07-.95-1.39-2.43-1.58-2.95-1.6-1.25-.13-2.45.74-3.09.74-.65 0-1.63-.72-2.69-.7-1.38.02-2.66.81-3.37 2.05-1.46 2.53-.37 6.27 1.02 8.32.7 1 1.52 2.13 2.6 2.09 1.05-.04 1.45-.67 2.71-.67 1.27 0 1.62.67 2.71.65 1.12-.02 1.83-1.01 2.51-2.02.8-1.15 1.13-2.27 1.14-2.33-.02-.01-2.17-.83-2.19-3.46zM24.16 13.66c.57-.71.95-1.69.85-2.66-.82.03-1.83.55-2.41 1.25-.52.62-.98 1.62-.86 2.58.92.07 1.85-.46 2.42-1.17z" />
                    <text x="34" y="17" fill="#fff" fontFamily="-apple-system, Helvetica, Arial, sans-serif" fontSize="7" fontWeight="400">Download on the</text>
                    <text x="34" y="30" fill="#fff" fontFamily="-apple-system, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="600">App Store</text>
                  </svg>
                </a>

                {/* Google Play badge — official Google spec. TODO(waitlist): swap href for openWaitlist("playstore") when relaunching waitlist gate. */}
                <a
                  href="https://drive.google.com/drive/folders/1vI9TAUDnSSLoxbbawBgpx-c-09_KpQ61"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  aria-label="Get it on Google Play"
                >
                  <svg
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 135 40"
                    className="h-[44px] w-auto"
                  >
                    <defs>
                      <linearGradient id="gp-blue" x1="3.05" y1=".11" x2="10.92" y2="7.98" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#00A0FF" />
                        <stop offset=".26" stopColor="#00BEFF" />
                        <stop offset=".51" stopColor="#00D2FF" />
                        <stop offset=".76" stopColor="#00DFFF" />
                        <stop offset="1" stopColor="#00E3FF" />
                      </linearGradient>
                      <linearGradient id="gp-orange" x1="16.95" y1="10.97" x2=".54" y2="-5.45" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#FFE000" />
                        <stop offset=".41" stopColor="#FFBD00" />
                        <stop offset=".78" stopColor="#FFA500" />
                        <stop offset="1" stopColor="#FF9C00" />
                      </linearGradient>
                      <linearGradient id="gp-red" x1="15.16" y1="12.6" x2="-3.71" y2="31.46" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#FF3A44" />
                        <stop offset="1" stopColor="#C31162" />
                      </linearGradient>
                      <linearGradient id="gp-green" x1="1.5" y1="-5.27" x2="9.93" y2="3.16" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#32A071" />
                        <stop offset=".07" stopColor="#2DA771" />
                        <stop offset=".48" stopColor="#15CF74" />
                        <stop offset=".8" stopColor="#06E775" />
                        <stop offset="1" stopColor="#00F076" />
                      </linearGradient>
                    </defs>
                    <rect width="135" height="40" rx="6" fill="#000" />
                    <rect x="0.5" y="0.5" width="134" height="39" rx="5.5" fill="none" stroke="#A6A6A6" strokeWidth="0.5" />
                    <g transform="translate(11 9)">
                      <path d="M.4.4A1.62 1.62 0 0 0 0 1.56v18.88c0 .47.14.86.4 1.16l.06.06L11.05 11v-.24L.46.34.4.4z" fill="url(#gp-blue)" />
                      <path d="m14.58 14.57-3.53-3.53v-.24l3.53-3.53.08.04 4.18 2.37c1.19.68 1.19 1.79 0 2.47l-4.18 2.37-.08.05z" fill="url(#gp-orange)" />
                      <path d="m14.66 14.52-3.61-3.6L.4 21.6c.39.42 1.04.47 1.77.06l12.49-7.14" fill="url(#gp-red)" />
                      <path d="M14.66 7.32 2.17.18C1.44-.23.79-.18.4.24L11.05 10.92l3.61-3.6z" fill="url(#gp-green)" />
                    </g>
                    <text x="40" y="17" fill="#fff" fontFamily="Roboto, Helvetica, Arial, sans-serif" fontSize="7" fontWeight="400">GET IT ON</text>
                    <text x="40" y="30" fill="#fff" fontFamily="Roboto, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="600">Google Play</text>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-brand font-medium mb-6 text-foreground">Because Better Records,<br/><span className="text-[#C2A3A3] italic font-serif">Create Better Results.</span></h2>
          <div className="mb-10 max-w-2xl mx-auto space-y-4">
            <p className="text-xl text-muted-foreground">
              When everything about your clients is in one place, your treatments become more precise, your results more consistent and your business more organised.
            </p>
            <p className="text-2xl font-serif italic text-[#C2A3A3]">
              This isn't just about notes — it's about running your clinic properly.
            </p>
          </div>
          <Button asChild size="lg" className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-10 h-16 text-lg" style={{ boxShadow: "0 0 24px 6px rgba(194,163,163,0.45), 0 8px 24px rgba(194,163,163,0.3)" }}>
            <Link href="/pricing">Start Membership</Link>
          </Button>
        </div>
      </section>

    </main>

    <WaitlistModal open={waitlist.open} source={waitlist.source} onClose={closeWaitlist} />
    </>
  );
}
