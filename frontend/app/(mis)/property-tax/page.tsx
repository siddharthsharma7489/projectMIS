"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Defaulter {
  uid: number;
  ownerName: string;
  ward: string;
  houseTaxRs: number;
  waterTaxRs: number;
  dueAmount: number;
}

export default function PropertyTaxPage() {
  const [defaulters, setDefaulters] = useState<Defaulter[]>([]);
  const [total, setTotal] = useState(0);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api<{ data: Defaulter[]; total: number }>("/api/tax/defaulters?limit=50").then((res) => {
      setDefaulters(res.data);
      setTotal(res.total);
    }).catch(console.error);
  }, []);

  async function sendReminders() {
    setSending(true);
    try {
      await api("/api/communication/alerts/bulk", {
        method: "POST",
        body: JSON.stringify({ propertyUids: defaulters.map((d) => d.uid), channel: "SMS" }),
      });
      alert(`Reminders queued for ${defaulters.length} properties (mock SMS)`);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-secondary">Property Tax Management</h1>
        <Button onClick={sendReminders} disabled={sending || defaulters.length === 0}>
          {sending ? "Sending..." : `Send Reminder (${defaulters.length})`}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{total} properties with pending dues</p>
      <div className="rounded-lg border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3">UID</th>
              <th className="text-left p-3">Owner</th>
              <th className="text-left p-3">Ward</th>
              <th className="text-right p-3">House Tax</th>
              <th className="text-right p-3">Due Amount</th>
            </tr>
          </thead>
          <tbody>
            {defaulters.map((d) => (
              <tr key={d.uid} className="border-b">
                <td className="p-3">{d.uid}</td>
                <td className="p-3">{d.ownerName}</td>
                <td className="p-3">{d.ward}</td>
                <td className="p-3 text-right">{formatCurrency(d.houseTaxRs)}</td>
                <td className="p-3 text-right font-medium text-primary">{formatCurrency(d.dueAmount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
