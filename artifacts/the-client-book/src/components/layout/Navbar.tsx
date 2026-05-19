import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, UserCircle, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { isAuthenticated, clearAuthToken } from "@/lib/auth";
import { apiFetch } from "@/lib/apiFetch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => isAuthenticated());

  useEffect(() => {
    setIsLoggedIn(isAuthenticated());
  }, [location]);

  useEffect(() => {
    const onStorage = () => setIsLoggedIn(isAuthenticated());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = async () => {
    await apiFetch(`/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
      skipAuth: true,
    }).catch(() => {});
    clearAuthToken();
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  const saveRedirectBeforeLogin = () => {
    const path = window.location.pathname + window.location.search;
    const skip = ["/login", "/signup", "/forgot-password"];
    if (path && !skip.some((p) => path.startsWith(p))) {
      sessionStorage.setItem("post_login_redirect", path);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <span className="text-xl font-sans tracking-tight select-none">
            <span className="text-[#4A4A4A] font-normal">the </span>
            <span className="text-[#C2A3A3] font-semibold">client</span>
            <span className="text-[#4A4A4A] font-normal"> book</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-foreground/60 hover:text-foreground transition-colors outline-none">
                  <UserCircle size={32} strokeWidth={1.5} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-rose-500 focus:text-rose-500">
                  <LogOut size={15} className="mr-2" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/login"
                onClick={saveRedirectBeforeLogin}
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Log in
              </Link>
              <Button asChild className="bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full px-6 transition-all" data-testid="nav-start-trial-btn">
                <Link href="/pricing">Get Started</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-foreground" onClick={toggleMenu} data-testid="mobile-menu-toggle">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-0 right-0 bg-background border-b border-border/40 p-6 flex flex-col space-y-4 md:hidden shadow-lg"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-foreground/80 hover:text-foreground py-2 border-b border-border/40"
              >
                {link.label}
              </Link>
            ))}
            {isLoggedIn ? (
              <div className="flex items-center gap-2 text-base font-medium text-foreground/80 py-2 border-b border-border/40">
                <UserCircle size={28} strokeWidth={1.5} />
                My account
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => {
                    saveRedirectBeforeLogin();
                    setIsOpen(false);
                  }}
                  className="text-base font-medium text-foreground/80 hover:text-foreground py-2 border-b border-border/40"
                >
                  Log in
                </Link>
                <Button asChild className="w-full bg-[#C2A3A3] text-white hover:bg-[#b09191] rounded-full mt-4" onClick={() => setIsOpen(false)}>
                  <Link href="/pricing">Join The Client Book</Link>
                </Button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
