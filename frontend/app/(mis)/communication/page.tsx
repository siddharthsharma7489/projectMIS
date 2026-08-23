"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface AlertLog {
  id: string;
  channel: string;
  message: string;
  status: string;
  sentAt: string;
  property: { uid: number; ownerName: string; ownerMobile: string };
}

export default function CommunicationPage() {
  const [alerts, setAlerts] = useState<AlertLog[]>([]);

  useEffect(() => {
    api<AlertLog[]>("/api/communication/alerts").then(setAlerts).catch(console.error);
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-secondary">Communication Log</h1>
      <p className="text-sm text-muted-foreground">Mock SMS/WhatsApp alert log — no real gateway integration in MVP</p>
      <div className="rounded-lg border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3">Date</th>
              <th className="text-left p-3">Channel</th>
              <th className="text-left p-3">Property UID</th>
              <th className="text-left p-3">Owner</th>
              <th className="text-left p-3">Message</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="p-3">{new Date(a.sentAt).toLocaleString("en-IN")}</td>
                <td className="p-3">{a.channel}</td>
                <td className="p-3">{a.property?.uid ?? "—"}</td>
                <td className="p-3">{a.property?.ownerName ?? "—"}</td>
                <td className="p-3 max-w-xs truncate">{a.message}</td>
                <td className="p-3"><span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">{a.status}</span></td>
              </tr>
            ))}
            {alerts.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No alerts sent yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
