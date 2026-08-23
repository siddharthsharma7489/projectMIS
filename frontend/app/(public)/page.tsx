import Link from "next/link";
import {
  Building2,
  BarChart3,
  Smartphone,
  ArrowRight,
  FileText,
  Droplets,
  CreditCard,
  HelpCircle,
  MapPin,
  ShieldCheck,
  Bell,
  Landmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/public/FeatureCard";
import { LeadershipSection } from "@/components/public/LeadershipSection";
import { NewsTicker } from "@/components/public/NewsTicker";

const demoStats = [
  { label: "Assessed Properties (Sample)", value: "1,250+" },
  { label: "Active Wards (Sample)", value: "12" },
  { label: "Citizen Services Online", value: "06" },
  { label: "MIS Staff Roles", value: "04" },
];

const quickLinks = [
  { href: "/services/payments", label: "Pay Property Tax", icon: CreditCard },
  { href: "/services/mutation", label: "Track Mutation", icon: FileText },
  { href: "/services/water-billing", label: "Water Billing Info", icon: Droplets },
  { href: "/citizen-services", label: "Submit Grievance", icon: HelpCircle },
  { href: "/contact", label: "Office Contact", icon: MapPin },
  { href: "/login", label: "Staff MIS Login", icon: ShieldCheck },
];

const notifications = [
  {
    title: "Online tax payment facility",
    body: "Citizens can search property UID and initiate online payment through the Payments section. (Demo notice)",
  },
  {
    title: "Mutation application tracking",
    body: "Use Application ID to view current status — Submitted, Under Review, Approved or Rejected. (Demo notice)",
  },
  {
    title: "Office working hours",
    body: "Nagar Panchayat Office remains open Monday–Saturday, 10:00 AM to 5:00 PM (except public holidays).",
  },
];

export default function HomePage() {
  return (
    <>
      <NewsTicker />

      <section className="bg-[#fff8f1] border-b">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl reveal">
            <p className="text-primary font-semibold text-sm mb-2">
              Uruwa Bazar Nagar Panchayat · District Gorakhpur · Uttar Pradesh
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-[2.65rem] font-bold text-secondary leading-tight mb-4">
              GIS &amp; Management Information System Portal
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
              An official digital platform for property tax, water billing, mutation services,
              grievance redressal and internal MIS operations — built to improve transparency,
              revenue administration and citizen convenience.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="transition-all duration-200 active:scale-[0.99]">
                <Link href="/services/payments">Pay Property Tax</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-white transition-all duration-200"
              >
                <Link href="/services/mutation">Track Application</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="transition-all duration-200 active:scale-[0.99]"
              >
                <Link href="/login">
                  Staff Login → MIS <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <LeadershipSection />

      <section className="py-10 md:py-12 bg-white border-b" aria-labelledby="about-mis">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 items-start">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
              About the Portal
            </p>
            <h2 id="about-mis" className="gov-section-title mb-3">
              Purpose of the MIS Portal
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
              The Uruwa Bazar GIS &amp; MIS Portal supports day-to-day municipal administration by
              digitizing property records, tax demand generation, payment tracking, mutation
              workflows and citizen grievance handling. Authorized staff access role-based MIS
              modules; citizens use public self-service pages for payments and applications.
            </p>
            <ul className="space-y-2 text-sm text-secondary">
              <li className="flex gap-2">
                <Landmark className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                Strengthen local body revenue and service delivery
              </li>
              <li className="flex gap-2">
                <ShieldCheck className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                Maintain audit trails with role-based staff access
              </li>
              <li className="flex gap-2">
                <Bell className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                Enable timely citizen communication and reminders
              </li>
            </ul>
            <Button asChild variant="outline" className="mt-5 transition-all duration-200">
              <Link href="/about">Read Challenges &amp; Vision</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 reveal reveal-delay-1">
            {demoStats.map((stat) => (
              <div key={stat.label} className="gov-card p-4 bg-[#fafafa]">
                <p className="text-2xl font-bold text-secondary">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-snug">{stat.label}</p>
              </div>
            ))}
            <p className="col-span-2 text-[11px] text-muted-foreground">
              Figures marked as Sample/Demo are illustrative for portal demonstration and are not
              published as official government statistics.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 container mx-auto px-4" aria-labelledby="services">
        <div className="mb-6 reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Citizen &amp; Staff Services
          </p>
          <h2 id="services" className="gov-section-title">
            Important Digital Services
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <FeatureCard
            icon={Building2}
            title="Property & Water Tax"
            description="Assessment support, demand visibility, payment tracking and defaulter follow-up for municipal property and water dues."
          />
          <FeatureCard
            icon={BarChart3}
            title="One-View MIS Dashboard"
            description="Internal dashboard for collection summaries, ward-wise insights, GIS property view and operational reports for authorized staff."
            color="bg-secondary"
          />
          <FeatureCard
            icon={Smartphone}
            title="Citizen Self-Service"
            description="Public pages for online payments, mutation tracking, grievance submission and service information without visiting the office first."
            color="bg-[#0B6E4F]"
          />
        </div>
      </section>

      <section className="py-10 md:py-12 bg-[#f8f9fb] border-y" aria-labelledby="quick-links">
        <div className="container mx-auto px-4">
          <div className="mb-6 reveal">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
              Quick Access
            </p>
            <h2 id="quick-links" className="gov-section-title">
              Quick Links
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="gov-card flex items-center gap-3 p-4 hover:bg-accent reveal"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center bg-primary/10 text-primary shrink-0">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="font-medium text-secondary text-sm">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 container mx-auto px-4" aria-labelledby="updates">
        <div className="mb-6 reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Notices
          </p>
          <h2 id="updates" className="gov-section-title">
            Latest Updates / Notifications
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {notifications.map((n) => (
            <article key={n.title} className="gov-card p-5 reveal">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-primary mb-2">
                Information
              </p>
              <h3 className="font-semibold text-secondary mb-2">{n.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{n.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 md:py-14 bg-secondary text-white">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Secure &amp; Compliant Digital Infrastructure
            </h2>
            <p className="text-white/75 text-sm md:text-base leading-relaxed mb-5">
              The portal is designed with role-based access control, encrypted transport, and
              auditable staff actions to protect citizen and municipal records. For assistance,
              contact the Nagar Panchayat office during working hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-secondary transition-all duration-200"
              >
                <Link href="/about">About &amp; Vision</Link>
              </Button>
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 transition-all duration-200"
              >
                <Link href="/contact">Contact / Help</Link>
              </Button>
            </div>
          </div>
          <div className="border border-white/15 bg-white/5 p-5 text-sm space-y-2">
            <p className="font-semibold">Helpdesk (Office)</p>
            <p className="text-white/75">Nagar Panchayat Office, Uruwa Bazar, Gorakhpur, UP — 273004</p>
            <p className="text-white/75">Hours: Mon–Sat, 10:00 AM – 5:00 PM</p>
            <p className="text-white/75">Email: office@uruwabazar.gov.in</p>
            <p className="text-white/50 text-xs pt-2">
              Phone number placeholder: +91-XXXX-XXXXXX (update with official contact)
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
