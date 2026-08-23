"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const ContactMap = dynamic(() => import("@/components/public/ContactMap"), { ssr: false });

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="bg-[#fff8f1] border-b">
        <div className="container mx-auto px-4 py-10 md:py-12 reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Helpdesk</p>
          <h1 className="gov-section-title mb-3">Contact / Help Information</h1>
          <p className="text-muted-foreground max-w-3xl text-sm md:text-base leading-relaxed">
            For property tax, water billing, mutation documents and grievance follow-up, please
            contact the Nagar Panchayat Office during working hours or use the online citizen
            services available on this portal.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5 reveal">
            <div className="gov-card p-5">
              <h3 className="font-semibold text-secondary mb-2">Office Address</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nagar Panchayat Office, Uruwa Bazar, Gorakhpur, Uttar Pradesh — 273004
              </p>
            </div>
            <div className="gov-card p-5">
              <h3 className="font-semibold text-secondary mb-2">Office Hours</h3>
              <p className="text-muted-foreground text-sm">Monday – Saturday: 10:00 AM – 5:00 PM</p>
              <p className="text-muted-foreground text-sm">Sunday &amp; Public Holidays: Closed</p>
            </div>
            <div className="gov-card p-5">
              <h3 className="font-semibold text-secondary mb-2">Contact Details</h3>
              <p className="text-muted-foreground text-sm">Phone: +91-XXXX-XXXXXX (demo placeholder)</p>
              <p className="text-muted-foreground text-sm">Email: office@uruwabazar.gov.in</p>
              <p className="text-muted-foreground text-sm mt-2">
                Related:{" "}
                <Link href="/citizen-services" className="text-primary hover:underline transition-colors duration-200">
                  Submit a grievance online
                </Link>
              </p>
            </div>
          </div>
          <div className="h-80 md:h-full min-h-[320px] overflow-hidden border reveal reveal-delay-1">
            <ContactMap />
          </div>
        </div>
      </div>
    </div>
  );
}
