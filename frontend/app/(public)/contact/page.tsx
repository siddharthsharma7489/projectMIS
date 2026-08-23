"use client";

import dynamic from "next/dynamic";

const ContactMap = dynamic(() => import("@/components/public/ContactMap"), { ssr: false });

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-8">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-secondary mb-2">Office Address</h3>
            <p className="text-muted-foreground">Nagar Panchayat Office, Uruwa Bazar, Gorakhpur, Uttar Pradesh — 273004</p>
          </div>
          <div>
            <h3 className="font-semibold text-secondary mb-2">Office Hours</h3>
            <p className="text-muted-foreground">Monday – Saturday: 10:00 AM – 5:00 PM</p>
            <p className="text-muted-foreground">Sunday & Public Holidays: Closed</p>
          </div>
          <div>
            <h3 className="font-semibold text-secondary mb-2">Contact</h3>
            <p className="text-muted-foreground">Phone: +91-XXXX-XXXXXX</p>
            <p className="text-muted-foreground">Email: office@uruwabazar.gov.in</p>
          </div>
        </div>
        <div className="h-80 rounded-xl overflow-hidden border">
          <ContactMap />
        </div>
      </div>
    </div>
  );
}
