import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="bg-[#fff8f1] border-b">
        <div className="container mx-auto px-4 py-10 md:py-12 reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Institutional Information
          </p>
          <h1 className="gov-section-title mb-3">About the MIS Portal</h1>
          <p className="text-muted-foreground max-w-3xl text-sm md:text-base leading-relaxed">
            The GIS &amp; Management Information System of Uruwa Bazar Nagar Panchayat is intended
            to modernize municipal record-keeping, tax administration and citizen service delivery
            while keeping processes transparent and auditable for authorized staff.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 md:py-12 space-y-10">
        <section className="grid md:grid-cols-2 gap-6">
          <div className="gov-card p-6 bg-red-50/40 reveal">
            <h2 className="text-lg font-semibold text-red-900 mb-4">Current Challenges</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span> Manual property tax assessment and billing processes
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span> Operational inefficiencies in demand generation and collection
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span> Limited visibility into ward-wise revenue and defaulters
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span> Paper-based mutation and grievance handling
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span> No centralized GIS mapping of assessed properties
              </li>
            </ul>
          </div>
          <div className="gov-card p-6 bg-emerald-50/40 reveal reveal-delay-1">
            <h2 className="text-lg font-semibold text-emerald-900 mb-4">Proposed Vision</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-emerald-600 font-bold">•</span> Unified digital ecosystem for Nagar Panchayat services
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-600 font-bold">•</span> Citizen-centric self-service portal and mobile access
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-600 font-bold">•</span> Secure infrastructure with role-based staff access
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-600 font-bold">•</span> Real-time dashboards and GIS-assisted property management
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-600 font-bold">•</span> Automated billing with transparent tax computation
              </li>
            </ul>
          </div>
        </section>

        <section className="gov-card p-6 reveal">
          <h2 className="text-lg font-semibold text-secondary mb-3">Government Initiatives Alignment</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Digital municipal services support the broader objective of accessible e-governance for
            citizens of Uttar Pradesh. This portal focuses on practical local-body workflows —
            property identification, dues awareness, online payment facilitation, mutation tracking
            and grievance registration — rather than replacing statutory office procedures.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <div className="border bg-[#fafafa] p-3">
              <p className="font-semibold text-secondary">Transparency</p>
              <p className="text-muted-foreground text-xs mt-1">Clear status visibility for applications and payments.</p>
            </div>
            <div className="border bg-[#fafafa] p-3">
              <p className="font-semibold text-secondary">Accountability</p>
              <p className="text-muted-foreground text-xs mt-1">Staff actions remain scoped by role permissions.</p>
            </div>
            <div className="border bg-[#fafafa] p-3">
              <p className="font-semibold text-secondary">Citizen Convenience</p>
              <p className="text-muted-foreground text-xs mt-1">Self-service options reduce unnecessary office visits.</p>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Button asChild className="transition-all duration-200">
            <Link href="/citizen-services">Citizen Services</Link>
          </Button>
          <Button asChild variant="outline" className="transition-all duration-200">
            <Link href="/contact">Contact Office</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
