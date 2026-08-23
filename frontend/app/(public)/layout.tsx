import type { Metadata } from "next";
import { PublicNavbar } from "@/components/public/Navbar";
import { PublicFooter } from "@/components/public/Footer";

export const metadata: Metadata = {
  title: "Uruwa Bazar Nagar Panchayat — GIS & MIS Portal",
  description: "Digitizing citizen services for Uruwa Bazar Nagar Panchayat, Gorakhpur",
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
