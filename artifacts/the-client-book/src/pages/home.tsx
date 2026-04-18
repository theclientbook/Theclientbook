import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MockupPhone } from "@/components/ui/MockupPhone";
import { FileText, Users, Image as ImageIcon, Bell, CheckCircle2 } from "lucide-react";
import appMockupImg from "@assets/IMG_8621_1776515469798.png";

export default function Home() {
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
    <main className="w-full flex flex-col min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden flex items-center bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#F7F6F4] rounded-full blur-3xl opacity-50 -translate-y-1/4 translate-x-1/4"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col space-y-8 max-w-xl"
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
              
              <motion.div variants={item}>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Everything you know about your clients — in one place. No more scattered notes, paper forms, or switching between apps.
                </p>
              </motion.div>
              
              <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-8 h-14 text-base shadow-md shadow-[#C2A3A3]/20">
                  <Link href="/pricing">Start Your Free Trial</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-border hover:bg-background/50">
                  <Link href="/#features">See How It Works</Link>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex justify-center lg:justify-end"
            >
              {/* Decorative elements behind phone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#F7F6F4] rounded-full z-0 opacity-80"></div>
              <img src="/images/hero-lifestyle.png" alt="Skin clinic aesthetic" className="absolute top-10 -left-10 w-48 h-48 object-cover rounded-2xl shadow-xl z-0 border-4 border-white opacity-80" />
              <MockupPhone />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#F7F6F4] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-brand font-medium mb-4 text-foreground">Everything you know about your clients — in one place.</h2>
            <p className="text-muted-foreground text-lg">No fluff. No complexity. Just exactly what a skin specialist needs, every single day.</p>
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
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-brand font-medium mb-4 text-foreground">
              See it in action.
            </h2>
            <p className="text-muted-foreground text-lg">
              A calm, clean space for every client — exactly how your clinic should feel.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 -m-10 bg-[#F7F6F4] rounded-full blur-3xl opacity-60 -z-10"></div>
              <img
                src={appMockupImg}
                alt="The Client Book app showing client relationship and profile screens"
                className="w-full max-w-xl lg:max-w-2xl drop-shadow-2xl"
                data-testid="img-app-mockup"
              />
            </div>
          </motion.div>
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

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-brand font-medium mb-6 text-foreground">Run a clinic,<br/><span className="text-[#C2A3A3] italic font-serif">not a beauty room.</span></h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join skin specialists who have traded scattered notes and paper forms for one calm, organised space — and started running their business with confidence, clarity, and control.
          </p>
          <Button asChild size="lg" className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-10 h-16 text-lg shadow-lg shadow-[#C2A3A3]/20">
            <Link href="/pricing">Start Your Free Trial</Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">No credit card required to start.</p>
        </div>
      </section>

    </main>
  );
}
