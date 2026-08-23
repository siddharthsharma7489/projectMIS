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
    <div className="bg-white">
      <div className="bg-[#fff8f1] border-b">
        <div className="container mx-auto px-4 py-10 md:py-12 reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            Public Services
          </p>
          <h1 className="gov-section-title mb-3">Citizen Services</h1>
          <p className="text-muted-foreground max-w-3xl text-sm md:text-base leading-relaxed">
            Use this section to register grievances, review common questions, and understand how
            SMS/WhatsApp reminders support tax and application updates. For payments and mutation
            tracking, use the dedicated service pages from the main menu.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="rounded-sm shadow-none reveal">
            <CardHeader>
              <CardTitle>Submit Grievance</CardTitle>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                  Grievance submitted successfully. Our team will respond within 7 working days.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="citizen-name">Name</Label>
                    <Input
                      id="citizen-name"
                      required
                      placeholder="Enter your full name"
                      value={form.citizenName}
                      onChange={(e) => setForm({ ...form, citizenName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="citizen-mobile">Mobile</Label>
                    <Input
                      id="citizen-mobile"
                      required
                      placeholder="Enter 10-digit mobile number"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="citizen-category">Category</Label>
                    <select
                      id="citizen-category"
                      className="flex h-10 w-full rounded-sm border px-3 text-sm transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      <option value="WATER_SUPPLY">Water Supply</option>
                      <option value="TAX_ASSESSMENT">Tax Assessment</option>
                      <option value="SANITATION">Sanitation</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="citizen-description">Description</Label>
                    <textarea
                      id="citizen-description"
                      className="flex w-full rounded-sm border px-3 py-2 text-sm min-h-[90px] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      required
                      placeholder="Describe your issue clearly"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>
                  <Button type="submit" className="transition-all duration-200">
                    Submit Grievance
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          <div className="reveal reveal-delay-1">
            <h2 className="text-lg font-semibold text-secondary mb-2">SMS / WhatsApp Alerts</h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Citizens may receive automated reminders for tax dues, payment confirmations and
              application status updates. Keep your registered mobile number updated at the office.
            </p>
            <h2 className="text-lg font-semibold text-secondary mb-3">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <div key={faq.q} className="gov-card p-4">
                  <p className="font-medium text-secondary text-sm">{faq.q}</p>
                  <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
