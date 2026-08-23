import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="bg-[#fff8f1] border-b">
        <div className="container mx-auto px-4 py-10 md:py-12">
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
          {/* Challenges */}
          <div className="rounded-sm border border-[#f1c9c9] bg-[#fff7f7] p-6 transition-[box-shadow,border-color] duration-200 ease-out hover:border-[#e8a0a0] hover:shadow-[0_4px_14px_rgba(127,29,29,0.10)]">
            <h2 className="text-lg font-semibold text-[#7f1d1d] mb-4">Current Challenges</h2>
            <ul className="space-y-3 text-sm text-[#4b5563]">
              <li className="flex gap-2">
                <span className="text-[#b91c1c] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Manual property tax assessment and billing processes</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#b91c1c] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Operational inefficiencies in demand generation and collection</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#b91c1c] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Limited visibility into ward-wise revenue and defaulters</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#b91c1c] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Paper-based mutation and grievance handling</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#b91c1c] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">No centralized GIS mapping of assessed properties</span>
              </li>
            </ul>
          </div>

          {/* Vision */}
          <div className="rounded-sm border border-[#b7e4d2] bg-[#f3fbf7] p-6 transition-[box-shadow,border-color] duration-200 ease-out hover:border-[#86d0b0] hover:shadow-[0_4px_14px_rgba(6,95,70,0.10)]">
            <h2 className="text-lg font-semibold text-[#065f46] mb-4">Proposed Vision</h2>
            <ul className="space-y-3 text-sm text-[#4b5563]">
              <li className="flex gap-2">
                <span className="text-[#059669] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Unified digital ecosystem for Nagar Panchayat services</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#059669] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Citizen-centric self-service portal and mobile access</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#059669] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Secure infrastructure with role-based staff access</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#059669] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Real-time dashboards and GIS-assisted property management</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#059669] font-bold shrink-0" aria-hidden>
                  •
                </span>
                <span className="text-[#4b5563]">Automated billing with transparent tax computation</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-sm border border-border bg-white p-6 transition-[box-shadow,border-color] duration-200 ease-out hover:border-primary/40 hover:shadow-[0_4px_14px_rgba(27,42,65,0.08)]">
          <h2 className="text-lg font-semibold text-secondary mb-3">Government Initiatives Alignment</h2>
          <p className="text-sm text-[#4b5563] leading-relaxed mb-4">
            Digital municipal services support the broader objective of accessible e-governance for
            citizens of Uttar Pradesh. This portal focuses on practical local-body workflows —
            property identification, dues awareness, online payment facilitation, mutation tracking
            and grievance registration — rather than replacing statutory office procedures.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <div className="border border-border bg-[#fafafa] p-3 transition-[box-shadow,border-color] duration-200 hover:border-primary/30 hover:shadow-sm">
              <p className="font-semibold text-secondary">Transparency</p>
              <p className="text-[#6b7280] text-xs mt-1">Clear status visibility for applications and payments.</p>
            </div>
            <div className="border border-border bg-[#fafafa] p-3 transition-[box-shadow,border-color] duration-200 hover:border-primary/30 hover:shadow-sm">
              <p className="font-semibold text-secondary">Accountability</p>
              <p className="text-[#6b7280] text-xs mt-1">Staff actions remain scoped by role permissions.</p>
            </div>
            <div className="border border-border bg-[#fafafa] p-3 transition-[box-shadow,border-color] duration-200 hover:border-primary/30 hover:shadow-sm">
              <p className="font-semibold text-secondary">Citizen Convenience</p>
              <p className="text-[#6b7280] text-xs mt-1">Self-service options reduce unnecessary office visits.</p>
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
