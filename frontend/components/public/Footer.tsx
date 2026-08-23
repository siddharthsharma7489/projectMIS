import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-lg mb-3">Uruwa Bazar Nagar Panchayat</h3>
            <p className="text-white/70 text-sm">
              Digitizing citizen services to enhance revenue, transparency, and operational efficiency.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/services/property-tax" className="hover:text-primary">Property Tax</Link></li>
              <li><Link href="/services/water-billing" className="hover:text-primary">Water Billing</Link></li>
              <li><Link href="/services/mutation" className="hover:text-primary">Mutation</Link></li>
              <li><Link href="/services/payments" className="hover:text-primary">Online Payments</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3">Citizen Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/citizen-services" className="hover:text-primary">Grievance Portal</Link></li>
              <li><Link href="/services/mutation" className="hover:text-primary">Track Application</Link></li>
              <li><Link href="/about" className="hover:text-primary">About & Vision</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Uruwa Bazar, Gorakhpur, UP</li>
              <li>Office Hours: 10 AM – 5 PM (Mon–Sat)</li>
              <li>Phone: +91-XXXX-XXXXXX</li>
              <li>Email: office@uruwabazar.gov.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} Uruwa Bazar Nagar Panchayat. CERT-IN compliant · AES-256 encrypted · Role-based access.
        </div>
      </div>
    </footer>
  );
}
