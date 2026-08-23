"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

interface Payment {
  id: string;
  propertyUid: number;
  amount: number;
  mode: string;
  status: string;
  transactionRef: string;
  paidAt: string;
  property: { ownerName: string; ward: string };
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    api<{ data: Payment[] }>("/api/payments").then((res) => setPayments(res.data)).catch(console.error);
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-secondary">Payment Ledger</h1>
      <p className="text-xs text-muted-foreground">Mock/sandbox payments — replace with real gateway when credentials available</p>
      <div className="rounded-lg border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3">Date</th>
              <th className="text-left p-3">Property UID</th>
              <th className="text-left p-3">Owner</th>
              <th className="text-right p-3">Amount</th>
              <th className="text-left p-3">Mode</th>
              <th className="text-left p-3">Ref</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="p-3">{p.paidAt ? new Date(p.paidAt).toLocaleDateString("en-IN") : "—"}</td>
                <td className="p-3">{p.propertyUid}</td>
                <td className="p-3">{p.property?.ownerName}</td>
                <td className="p-3 text-right">{formatCurrency(p.amount)}</td>
                <td className="p-3">{p.mode}</td>
                <td className="p-3 font-mono text-xs">{p.transactionRef}</td>
                <td className="p-3"><span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">{p.status}</span></td>
              </tr>
            ))}
            {payments.length === 0 && <tr><td colSpan={7} className="p-8 text-center text-muted-foreground">No payments recorded</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
