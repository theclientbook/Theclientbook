import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = {
  "Getting Started": [
    {
      q: "Do I need a booking system to use The Client Book?",
      a: "No! The Client Book is a standalone CRM and digital record system. It's perfect for specialists who already have a booking system they like (like Fresha or Acuity) but want a more elegant, dedicated space for consultation forms, photos, and clinical notes."
    },
    {
      q: "Can I import my existing clients?",
      a: "Yes, you can easily upload a CSV file of your current client list to instantly populate your new Client Book. Our support team is happy to help you with this transition."
    },
    {
      q: "Is there a mobile app?",
      a: "The Client Book is a Progressive Web App (PWA). This means you can save it directly to your phone or tablet's home screen and it will function exactly like a native app, complete with offline capabilities and a full-screen calm interface."
    }
  ],
  "Features": [
    {
      q: "Can I customize the consultation forms?",
      a: "Absolutely. We provide beautifully designed templates for standard skin consultations, but you can build your own forms from scratch using our drag-and-drop builder to capture exactly the information you need."
    },
    {
      q: "How does the before & after photo system work?",
      a: "You can upload photos directly from your device into a client's profile. They are securely stored and organized by date, making it incredibly easy to show clients their progress side-by-side during a treatment."
    },
    {
      q: "Can clients fill out forms on their own devices?",
      a: "Yes. You can email a secure link to a consultation form prior to their appointment. They fill it out at home, and it automatically syncs to their profile in your Client Book before they even walk through the door."
    }
  ],
  "Billing & Subscriptions": [
    {
      q: "How does the 14-day free trial work?",
      a: "You get full access to all features for 14 days without entering a credit card. If you love it, you can choose a monthly or yearly plan. If it's not for you, your account will simply expire."
    },
    {
      q: "Can I switch from Monthly to Yearly later?",
      a: "Yes, you can upgrade to the yearly plan at any time from your billing settings to take advantage of the 37% discount."
    }
  ],
  "Privacy & Security": [
    {
      q: "Are my client's clinical records secure?",
      a: "Security is our top priority. All data is encrypted both in transit and at rest using industry-standard AES-256 encryption. We utilize secure, compliant cloud infrastructure to ensure your sensitive records are protected."
    },
    {
      q: "Who owns my data?",
      a: "You do. We simply host it for you. You can export your entire database (including notes and photos) at any time if you decide to leave the platform."
    },
    {
      q: "Is The Client Book GDPR compliant?",
      a: "Yes, we are fully GDPR compliant. We provide the tools you need to easily handle client data requests, right-to-be-forgotten deletions, and secure data handling."
    }
  ]
};

export default function FAQ() {
  return (
    <main className="w-full flex flex-col min-h-screen pt-28 pb-20 bg-[#F7F6F4]">
      <div className="max-w-3xl mx-auto px-6 w-full">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-brand font-medium mb-6 text-foreground">Questions? We have answers.</h1>
          <p className="text-lg text-muted-foreground">Everything you need to know about getting started with The Client Book.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          {Object.entries(faqs).map(([category, questions], index) => (
            <div key={category} className="bg-white p-8 rounded-3xl shadow-sm border border-border/40">
              <h2 className="text-xl font-brand font-medium mb-6 text-[#C2A3A3]">{category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {questions.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${index}-${i}`} className="border-b-border/40">
                    <AccordionTrigger className="text-left font-medium text-foreground hover:text-[#C2A3A3] transition-colors py-4">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a href="mailto:hello@theclientbookapp.com" className="inline-flex items-center justify-center font-medium text-[#C2A3A3] hover:underline">
            Email us at hello@theclientbookapp.com
          </a>
        </div>

      </div>
    </main>
  );
}
