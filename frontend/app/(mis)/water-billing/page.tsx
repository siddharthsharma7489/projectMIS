"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface WaterSummary {
  totalConnections: number;
  metered: number;
  nonMetered: number;
  meteredTax: number;
  nonMeteredTax: number;
  totalWaterTax: number;
}

export default function WaterBillingPage() {
  const [summary, setSummary] = useState<WaterSummary | null>(null);

  useEffect(() => {
    api<WaterSummary>("/api/tax/water-summary").then(setSummary).catch(console.error);
  }, []);

  if (!summary) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-secondary">Water Charges Billing</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">Total Connections</p><p className="text-2xl font-bold">{summary.totalConnections}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">Metered</p><p className="text-2xl font-bold">{summary.metered}</p><p className="text-sm text-muted-foreground">{formatCurrency(summary.meteredTax)}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">Non-Metered</p><p className="text-2xl font-bold">{summary.nonMetered}</p><p className="text-sm text-muted-foreground">{formatCurrency(summary.nonMeteredTax)}</p></CardContent></Card>
      </div>
      <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">Total Water Tax</p><p className="text-3xl font-bold text-primary">{formatCurrency(summary.totalWaterTax)}</p></CardContent></Card>
    </div>
  );
}
