"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface Summary {
  propertyCount: number;
  totalCollected: number;
  pendingDues: number;
  pendingMutations: number;
  openGrievances: number;
  revenueByMonth: { month: string; amount: number }[];
  collectionByWard: { ward: string; count: number; totalTax: number }[];
}

const COLORS = ["#F5821F", "#1B2A41", "#10B981", "#3B82F6", "#8B5CF6"];

export default function DashboardPage() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    api<Summary>("/api/tax/summary").then(setSummary).catch(console.error);
  }, []);

  if (!summary) {
    return (
      <div className="space-y-4 reveal">
        <h1 className="text-2xl font-bold text-secondary">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Loading dashboard data...</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="pt-6 h-20 bg-muted/40" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Properties", value: summary.propertyCount.toLocaleString("en-IN") },
    { label: "Total Collection", value: formatCurrency(summary.totalCollected) },
    { label: "Pending Dues", value: formatCurrency(summary.pendingDues) },
    { label: "Pending Mutations", value: summary.pendingMutations.toString() },
    { label: "Open Grievances", value: summary.openGrievances.toString() },
  ];

  return (
    <div className="space-y-6 reveal">
      <h1 className="text-2xl font-bold text-secondary">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="transition-shadow duration-200 hover:shadow-sm">
            <CardContent className="pt-6">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-xl font-bold text-secondary mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Revenue Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={summary.revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Bar dataKey="amount" fill="#F5821F" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Collection by Ward</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={summary.collectionByWard} dataKey="totalTax" nameKey="ward" cx="50%" cy="50%" outerRadius={80} label={({ ward }) => ward.split(" - ")[0]}>
                  {summary.collectionByWard.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
