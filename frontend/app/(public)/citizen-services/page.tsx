"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CitizenServicesPage() {
  const [form, setForm] = useState({ citizenName: "", mobile: "", category: "WATER_SUPPLY", description: "" });
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await api("/api/grievances", { method: "POST", body: JSON.stringify(form) });
    setSubmitted(true);
  }

  const faqs = [
    { q: "How do I pay property tax online?", a: "Visit the Online Payments page, enter your property UID, and complete the payment." },
    { q: "How do I track my mutation application?", a: "Go to the Mutation page and enter your application ID in the Track Application section." },
    { q: "How do I receive SMS alerts?", a: "SMS/WhatsApp alerts are sent automatically for tax reminders. Contact the office to update your mobile number." },
    { q: "What documents are needed for mutation?", a: "Property UID, identity proof, and supporting documents for the requested change." },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-8">Citizen Services</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader><CardTitle>Submit Grievance</CardTitle></CardHeader>
          <CardContent>
            {submitted ? (
              <div className="p-4 bg-emerald-50 rounded-lg text-emerald-800">
                Grievance submitted successfully. Our team will respond within 7 working days.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><Label>Name</Label><Input required value={form.citizenName} onChange={(e) => setForm({ ...form, citizenName: e.target.value })} /></div>
                <div><Label>Mobile</Label><Input required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} /></div>
                <div>
                  <Label>Category</Label>
                  <select className="flex h-10 w-full rounded-md border px-3 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="WATER_SUPPLY">Water Supply</option>
                    <option value="TAX_ASSESSMENT">Tax Assessment</option>
                    <option value="SANITATION">Sanitation</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div><Label>Description</Label><textarea className="flex w-full rounded-md border px-3 py-2 text-sm min-h-[80px]" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
                <Button type="submit">Submit Grievance</Button>
              </form>
            )}
          </CardContent>
        </Card>

        <div>
          <h2 className="text-xl font-semibold mb-4">SMS/WhatsApp Alerts</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Opt-in to receive automated alerts for tax due reminders, payment confirmations, and application status updates via SMS and WhatsApp.
          </p>
          <h2 className="text-xl font-semibold mb-4">FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border rounded-lg p-4">
                <p className="font-medium text-secondary text-sm">{faq.q}</p>
                <p className="text-muted-foreground text-sm mt-1">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
