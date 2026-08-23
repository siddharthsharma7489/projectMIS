import Link from "next/link";
import { Building2, BarChart3, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/public/FeatureCard";

export default function HomePage() {
  return (
    <>
      <section className="bg-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary font-medium mb-3">Uruwa Bazar Nagar Panchayat, Gorakhpur</p>
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4 max-w-3xl mx-auto leading-tight">
            GIS & Management Information System — Portal for Tax Management
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Digitizing citizen services to enhance revenue, transparency, and operational efficiency
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/services/payments">Pay Property Tax</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services/mutation">Track Application</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/login">Staff Login → MIS <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={Building2}
            title="Property & Water Tax"
            description="Automated billing, demand generation, payment tracking, and defaulter management for all assessed properties."
          />
          <FeatureCard
            icon={BarChart3}
            title="One View Dashboard"
            description="Smart management dashboard with revenue analytics, ward-wise collection reports, and real-time GIS mapping."
            color="bg-secondary"
          />
          <FeatureCard
            icon={Smartphone}
            title="Citizen App"
            description="Self-service portal and mobile app for tax payments, mutation requests, grievance submission, and application tracking."
            color="bg-emerald-600"
          />
        </div>
      </section>

      <section className="py-16 bg-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Secure & Compliant Digital Infrastructure</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8">
            Built with CERT-IN compliance standards, AES-256 encryption, and role-based access control to protect citizen data.
          </p>
          <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-secondary">
            <Link href="/about">Learn About Our Vision</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
