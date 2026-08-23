export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-8">Challenges & Vision</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-xl border p-8 bg-red-50/50">
          <h2 className="text-xl font-semibold text-red-800 mb-4">Current Challenges</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-2"><span className="text-red-500">•</span> Manual property tax assessment and billing processes</li>
            <li className="flex gap-2"><span className="text-red-500">•</span> Operational inefficiencies in demand generation and collection</li>
            <li className="flex gap-2"><span className="text-red-500">•</span> Limited visibility into ward-wise revenue and defaulters</li>
            <li className="flex gap-2"><span className="text-red-500">•</span> Paper-based mutation and grievance handling</li>
            <li className="flex gap-2"><span className="text-red-500">•</span> No centralized GIS mapping of assessed properties</li>
          </ul>
        </div>
        <div className="rounded-xl border p-8 bg-emerald-50/50">
          <h2 className="text-xl font-semibold text-emerald-800 mb-4">Proposed Vision</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex gap-2"><span className="text-emerald-500">•</span> Unified digital ecosystem for all Nagar Panchayat services</li>
            <li className="flex gap-2"><span className="text-emerald-500">•</span> Citizen-centric self-service portal and mobile app</li>
            <li className="flex gap-2"><span className="text-emerald-500">•</span> Secure & compliant infrastructure (CERT-IN, AES-256, RBAC)</li>
            <li className="flex gap-2"><span className="text-emerald-500">•</span> Real-time dashboards and GIS integration for smart management</li>
            <li className="flex gap-2"><span className="text-emerald-500">•</span> Automated billing with transparent tax computation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
