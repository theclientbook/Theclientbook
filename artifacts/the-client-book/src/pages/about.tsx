import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-white">

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[#F7F6F4] text-[#C2A3A3] text-sm font-medium border border-[#C2A3A3]/20 w-fit">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl font-brand font-medium text-foreground leading-[1.1]">
              Built for skin specialists,<br/>
              <span className="text-[#C2A3A3] italic font-serif">by a skin specialist.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Client Book was created from real, day-to-day experience — not a tech company's idea of what a skin therapist might need.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl">
              <img src="/images/about-therapist.png" alt="Therapist in clinic" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#F7F6F4] rounded-full -z-10"></div>
          </motion.div>
        </div>

        {/* Main story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto space-y-8 text-lg text-muted-foreground leading-relaxed mb-20"
        >
          <p>
            I was constantly switching between iPhone notes, paper consultation forms, separate apps for forms, a booking diary, and even photo albums for each client. Everything was everywhere. Nothing felt simple, and it was far too easy for important details to get lost.
          </p>
          <p>
            A messy system creates a messy mind — and that shows in your appointments. Trying to quickly gather everything you know about one client in the 10-minute gap before your next appointment? It's stressful, rushed, and not how a professional clinic should run.
          </p>
          <p className="text-foreground font-medium text-xl">
            That's why I created The Client Book.
          </p>
          <p>
            The app is designed to be easy to use, with no fluff — just exactly what you need. Every note, form, appointment, and photo for each client, all in one place. No switching between apps. No digging through messages or folders. Just clear, organised information at your fingertips, exactly when you need it.
          </p>
        </motion.div>

        {/* The deeper reason */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#F7F6F4] rounded-[2rem] p-10 md:p-16 mb-20 max-w-4xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-brand font-medium text-foreground mb-6">
            It goes deeper than organisation.
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              The real reason behind The Client Book is about <span className="text-foreground font-medium">relationships</span>. Because when you truly know your clients — their birthdays, their children's names, the things they mentioned in passing — you build trust.
            </p>
            <p>
              And when you build strong client relationships, you will build your diary.
            </p>
            <p>
              The Client Book helps you remember the details that matter, stay consistent in your client care, and run your business with <span className="text-foreground font-medium">confidence, clarity, and control</span> — every single day.
            </p>
          </div>
        </motion.div>

        {/* Three pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {[
            {
              label: "Never forget anything",
              body: "Store treatment history, preferences, reactions, and personal details. Every client's journey, tracked with care."
            },
            {
              label: "Run a clinic, not a beauty room",
              body: "Structured systems. Professional client management. Operate at a level that reflects the quality of your work."
            },
            {
              label: "Build stronger relationships",
              body: "When clients feel truly known and remembered, they come back. And they bring their friends."
            }
          ].map((pillar, i) => (
            <div key={i} className="border border-border/50 rounded-3xl p-8 hover:border-[#C2A3A3]/40 transition-colors">
              <div className="w-8 h-1 bg-[#C2A3A3] rounded-full mb-6"></div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{pillar.label}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-brand font-medium text-foreground mb-4">
            Ready to take control of your client records?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Start your free trial today — no credit card required.
          </p>
          <Button asChild size="lg" className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-10 h-14 text-base shadow-md shadow-[#C2A3A3]/20" data-testid="button-about-cta">
            <Link href="/pricing">Start Your Free Trial</Link>
          </Button>
        </div>

      </div>
    </main>
  );
}
