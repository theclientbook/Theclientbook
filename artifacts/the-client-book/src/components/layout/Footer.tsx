import { Link } from "wouter";
import { Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border/40 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-brand font-medium tracking-tight text-xl text-foreground">the client book</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              All your clients. One beautiful app. The digital record system built specifically for self-employed skin specialists.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/#features" className="text-muted-foreground hover:text-[#C2A3A3] transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="text-muted-foreground hover:text-[#C2A3A3] transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-[#C2A3A3] transition-colors">About Us</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-[#C2A3A3] transition-colors">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://instagram.com/theclientbookapp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-muted-foreground hover:text-[#C2A3A3] transition-colors"
                  data-testid="footer-instagram-link"
                >
                  <Instagram size={18} className="mr-2" />
                  @theclientbookapp
                </a>
              </li>
              <li>
                <a 
                  href="mailto:hello@theclientbookapp.com" 
                  className="flex items-center text-muted-foreground hover:text-[#C2A3A3] transition-colors"
                  data-testid="footer-email-link"
                >
                  <Mail size={18} className="mr-2" />
                  hello@theclientbookapp.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">© 2026 The Client Book. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
            <Link href="/dpa" className="text-sm text-muted-foreground hover:text-foreground">Data Processing Agreement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
