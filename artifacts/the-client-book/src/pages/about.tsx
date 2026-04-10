import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-brand font-medium text-foreground">
              Built for the professionals who <span className="text-[#C2A3A3] italic font-serif">care</span>.
            </h1>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                The Client Book was born from a simple frustration: why does software for beauty and skin professionals have to feel so clunky?
              </p>
              <p>
                As an independent skin specialist, your environment is calm, curated, and highly intentional. But the moment you open a clinic management app, you're hit with aggressive colors, confusing booking grids, and features you don't need. 
              </p>
              <p>
                Or worse, you're stuck using paper consultation forms that pile up in locked cabinets, impossible to reference quickly when a client is actually sitting in front of you.
              </p>
            </div>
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

        <div className="max-w-3xl mx-auto text-center space-y-12">
          <div className="p-10 bg-[#F7F6F4] rounded-[2rem]">
            <h2 className="text-2xl font-brand font-medium mb-4 text-foreground">Our Philosophy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We believe a CRM shouldn't feel like a spreadsheet. It should feel like a premium notebook—quiet, reliable, and beautifully crafted. We intentionally chose not to build a booking system. We chose to build the best possible digital record system for the solo professional.
            </p>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-brand font-medium text-foreground">Designed for the solo specialist</h2>
            <p className="text-lg text-muted-foreground">
              Whether you're an aesthetician, facialist, or holistic skin therapist, The Client Book respects your workflow. It's a tool that matches the professionalism you bring to your clients every day.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
