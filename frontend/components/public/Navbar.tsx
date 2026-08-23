"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services/property-tax", label: "Property Tax" },
  { href: "/services/water-billing", label: "Water Billing" },
  { href: "/services/mutation", label: "Mutation" },
  { href: "/citizen-services", label: "Citizen Services" },
  { href: "/contact", label: "Contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">
            UB
          </div>
          <div className="hidden sm:block">
            <p className="font-semibold text-secondary text-sm leading-tight">Uruwa Bazar</p>
            <p className="text-xs text-muted-foreground">Nagar Panchayat</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-sm rounded-md transition-colors",
                pathname === link.href ? "text-primary font-medium" : "text-secondary/70 hover:text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild className="bg-secondary hover:bg-secondary/90 font-semibold">
          <Link href={isAuthenticated ? "/dashboard" : "/login"}>
            MIS {isAuthenticated ? "→ Dashboard" : "→ Staff Login"}
          </Link>
        </Button>
      </div>
    </header>
  );
}
