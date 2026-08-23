"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuthStore } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About MIS" },
  { href: "/services/property-tax", label: "Property Tax" },
  { href: "/services/water-billing", label: "Water Billing" },
  { href: "/services/mutation", label: "Mutation" },
  { href: "/citizen-services", label: "Citizen Services" },
  { href: "/contact", label: "Contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState("");

  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleString("en-IN", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top utility bar — UP government style */}
      <div className="bg-[#111827] text-white text-xs">
        <div className="container mx-auto px-4 h-8 flex items-center justify-between gap-3">
          <p className="truncate">
            Government of Uttar Pradesh · Uruwa Bazar Nagar Panchayat, Gorakhpur
          </p>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <span className="text-white/70">{now}</span>
            <Link href="#main-content" className="hover:text-primary transition-colors duration-200">
              Skip to Content
            </Link>
          </div>
        </div>
      </div>

      {/* Identity header */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 min-w-0 group">
            <Image
              src="/images/up-emblem.png"
              alt="Emblem of the Government of Uttar Pradesh"
              width={56}
              height={56}
              className="h-12 w-12 sm:h-14 sm:w-14 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.02]"
              priority
            />
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs text-muted-foreground leading-tight">
                Government of Uttar Pradesh
              </p>
              <p className="font-bold text-secondary text-sm sm:text-base leading-tight truncate">
                Uruwa Bazar Nagar Panchayat
              </p>
              <p className="text-[11px] sm:text-xs text-primary font-medium leading-tight">
                GIS &amp; Management Information System Portal
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              asChild
              className="hidden sm:inline-flex bg-secondary hover:bg-secondary/90 active:bg-secondary/80 font-semibold transition-all duration-200"
            >
              <Link href={isAuthenticated ? "/dashboard" : "/login"}>
                {isAuthenticated ? "MIS Dashboard" : "Staff Login"}
              </Link>
            </Button>
            <button
              type="button"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-border text-secondary hover:bg-accent transition-colors duration-200"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Orange navigation bar */}
      <nav className="bg-primary text-white" aria-label="Main navigation">
        <div className="container mx-auto px-4">
          <ul className="hidden lg:flex items-stretch gap-0.5">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "inline-flex h-11 items-center px-3 text-sm font-medium transition-colors duration-200",
                      active ? "bg-black/15 underline underline-offset-4" : "hover:bg-black/10"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-b bg-white animate-in fade-in duration-200">
          <div className="container mx-auto px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block px-3 py-2.5 text-sm border-l-2 transition-colors duration-200",
                  pathname === link.href
                    ? "border-primary text-primary font-semibold bg-accent"
                    : "border-transparent text-secondary hover:bg-accent hover:border-primary/40"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={isAuthenticated ? "/dashboard" : "/login"}
              className="mt-2 flex h-10 items-center justify-center bg-secondary text-white text-sm font-semibold hover:bg-secondary/90 transition-colors duration-200"
            >
              {isAuthenticated ? "Open MIS Dashboard" : "Staff Login"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
