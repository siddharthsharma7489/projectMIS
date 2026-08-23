import Link from "next/link";
import Image from "next/image";

export function PublicFooter() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-start gap-3 mb-3">
              <Image
                src="/images/up-emblem.png"
                alt="Emblem of the Government of Uttar Pradesh"
                width={40}
                height={40}
                className="h-10 w-10 object-contain bg-white rounded-sm p-0.5"
              />
              <div>
                <h3 className="font-semibold text-base leading-snug">
                  Uruwa Bazar Nagar Panchayat
                </h3>
                <p className="text-white/60 text-xs mt-0.5">Government of Uttar Pradesh</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Official GIS &amp; MIS portal for property tax, water billing, mutation services and
              citizen grievance support in Uruwa Bazar, Gorakhpur.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-sm uppercase tracking-wide text-white/90">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/services/property-tax" className="hover:text-primary transition-colors duration-200">
                  Property Tax
                </Link>
              </li>
              <li>
                <Link href="/services/water-billing" className="hover:text-primary transition-colors duration-200">
                  Water Billing
                </Link>
              </li>
              <li>
                <Link href="/services/mutation" className="hover:text-primary transition-colors duration-200">
                  Mutation
                </Link>
              </li>
              <li>
                <Link href="/services/payments" className="hover:text-primary transition-colors duration-200">
                  Online Payments
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-sm uppercase tracking-wide text-white/90">
              Citizen Corner
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/citizen-services" className="hover:text-primary transition-colors duration-200">
                  Grievance Portal
                </Link>
              </li>
              <li>
                <Link href="/services/mutation" className="hover:text-primary transition-colors duration-200">
                  Track Application
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors duration-200">
                  About &amp; Vision
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary transition-colors duration-200">
                  Staff MIS Login
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3 text-sm uppercase tracking-wide text-white/90">
              Contact / Help
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Nagar Panchayat Office, Uruwa Bazar, Gorakhpur, UP — 273004</li>
              <li>Office Hours: 10 AM – 5 PM (Mon–Sat)</li>
              <li>Phone: +91-XXXX-XXXXXX (demo)</li>
              <li>Email: office@uruwabazar.gov.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-5 flex flex-col md:flex-row gap-2 md:items-center md:justify-between text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} Uruwa Bazar Nagar Panchayat, Gorakhpur. All rights reserved.
          </p>
          <p>Role-based access · Encrypted sessions · For official municipal use</p>
        </div>
      </div>
    </footer>
  );
}
