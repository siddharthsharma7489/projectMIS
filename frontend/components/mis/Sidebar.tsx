"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore, ROLE_PERMISSIONS, canAccess, Role } from "@/lib/auth";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Building2, Receipt, Droplets, FileEdit,
  Map, CreditCard, MessageSquare, Users, BarChart3, LogOut,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["SURVEYOR", "CLERK", "OFFICER", "ADMIN"] },
  { href: "/properties", label: "Properties", icon: Building2, roles: ROLE_PERMISSIONS.properties },
  { href: "/property-tax", label: "Property Tax", icon: Receipt, roles: ["CLERK", "OFFICER", "ADMIN"] },
  { href: "/water-billing", label: "Water Billing", icon: Droplets, roles: ["CLERK", "OFFICER", "ADMIN"] },
  { href: "/mutation-requests", label: "Mutations", icon: FileEdit, roles: ROLE_PERMISSIONS.mutations },
  { href: "/gis-map", label: "GIS Map", icon: Map, roles: ["SURVEYOR", "CLERK", "OFFICER", "ADMIN"] },
  { href: "/payments", label: "Payments", icon: CreditCard, roles: ROLE_PERMISSIONS.payments },
  { href: "/communication", label: "Communication", icon: MessageSquare, roles: ROLE_PERMISSIONS.communication },
  { href: "/reports", label: "Reports", icon: BarChart3, roles: ROLE_PERMISSIONS.reports },
  { href: "/users", label: "Users", icon: Users, roles: ROLE_PERMISSIONS.users },
];

export function MisSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isAuthenticated, fetchMe } = useAuthStore();

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("accessToken")) {
      fetchMe();
    }
  }, [fetchMe]);

  useEffect(() => {
    if (!isAuthenticated && pathname !== "/login") {
      router.push("/login");
    }
  }, [isAuthenticated, pathname, router]);

  if (pathname === "/login") return null;

  const role = user?.role as Role;

  return (
    <aside className="w-64 bg-secondary text-white flex flex-col min-h-screen">
      <div className="p-4 border-b border-white/10">
        <p className="font-bold text-sm">Uruwa Bazar MIS</p>
        <p className="text-xs text-white/60">Management Portal</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {navItems.filter((item) => role && canAccess(role, item.roles as Role[])).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
              pathname.startsWith(item.href) ? "bg-primary text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        {user && (
          <div className="mb-3">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-white/60">{user.role}</p>
          </div>
        )}
        <button onClick={() => { logout(); router.push("/login"); }} className="flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  );
}
