import { Link, useLocation } from "wouter";
import { Menu, X, GraduationCap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/academics", label: "Academics" },
    { href: "/admissions", label: "Admissions" },
    { href: "/faculty", label: "Faculty" },
    { href: "/campus-life", label: "Campus Life" },
    { href: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = location === "/";
  const isTransparent = useMemo(() => isHome && !scrolled, [isHome, scrolled]);

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full text-white transition-colors duration-300",
        isTransparent
          ? "bg-transparent"
          : "bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/80 shadow-lg border-b border-secondary/20"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-white p-2 rounded-full shadow-md group-hover:scale-105 transition-transform">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-serif tracking-wide text-white">
                JP Group Of Institutions
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-secondary">
                EDUCATION PER EXCELLENCE
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-secondary relative py-2 group",
                  location === link.href ? "text-secondary" : "text-gray-300"
                )}
              >
                {link.label}
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-0.5 bg-secondary transform origin-left transition-transform duration-300 ease-out",
                  location === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )} />
              </Link>
            ))}
            <Link href="/admissions">
              <Button 
                variant="secondary" 
                size="sm" 
                className="bg-secondary text-primary hover:bg-white hover:text-primary font-bold shadow-md transform hover:-translate-y-0.5 transition-all"
              >
                Apply Now
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-secondary transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary border-t border-primary-foreground/10 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1 px-4 py-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-3 rounded-md text-base font-medium transition-colors hover:bg-primary-foreground/10",
                  location === link.href ? "text-secondary bg-primary-foreground/5" : "text-gray-300"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 pt-6 border-t border-primary-foreground/10">
              <Link href="/admissions" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-secondary text-primary hover:bg-white font-bold">
                  Apply Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
