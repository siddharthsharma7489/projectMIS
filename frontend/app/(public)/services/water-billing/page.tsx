export default function WaterBillingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-4">Water Charges Billing</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Comprehensive water connection database with flexible billing for metered and non-metered connections, plus dues tracking.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl border p-6">
          <h3 className="font-semibold text-secondary mb-2">Connection Database</h3>
          <p className="text-sm text-muted-foreground">All water connections linked to property records with source type (hand pump, piped, well).</p>
        </div>
        <div className="rounded-xl border p-6">
          <h3 className="font-semibold text-secondary mb-2">Flexible Billing</h3>
          <p className="text-sm text-muted-foreground">Separate billing for metered vs non-metered connections based on water source type.</p>
        </div>
        <div className="rounded-xl border p-6">
          <h3 className="font-semibold text-secondary mb-2">Dues Tracking</h3>
          <p className="text-sm text-muted-foreground">Track water tax dues alongside property tax with integrated payment ledger.</p>
        </div>
      </div>
    </div>
  );
}
