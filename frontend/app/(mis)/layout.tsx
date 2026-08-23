"use client";

import { usePathname } from "next/navigation";
import { MisSidebar } from "@/components/mis/Sidebar";

export default function MisLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <MisSidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b bg-white flex items-center px-6">
          <h1 className="text-sm font-medium text-secondary/70">Uruwa Bazar Nagar Panchayat — MIS Portal</h1>
        </header>
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
