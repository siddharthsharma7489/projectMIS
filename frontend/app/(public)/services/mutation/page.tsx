"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MutationPage() {
  const [form, setForm] = useState({ propertyUid: "", applicantName: "", applicantMobile: "", requestType: "NAME_CORRECTION", description: "" });
  const [trackId, setTrackId] = useState("");
  const [trackResult, setTrackResult] = useState<{ id: string; status: string; requestType: string; createdAt: string } | null>(null);
  const [submitted, setSubmitted] = useState<{ id: string } | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const data = await api<{ id: string }>("/api/mutation-requests", {
        method: "POST",
        body: JSON.stringify({ ...form, propertyUid: parseInt(form.propertyUid) }),
      });
      setSubmitted(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Submission failed");
    }
  }

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    try {
      const data = await api<{ id: string; status: string; requestType: string; createdAt: string }>(
        `/api/mutation-requests/track/${trackId}`
      );
      setTrackResult(data);
    } catch {
      setTrackResult(null);
      setError("Application not found");
    }
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-4">Property Reclassification / Mutation</h1>
      <p className="text-muted-foreground mb-8">Submit online applications for name correction, reassessment, or property reclassification.</p>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader><CardTitle>Submit Application</CardTitle></CardHeader>
          <CardContent>
            {submitted ? (
              <div className="p-4 bg-emerald-50 rounded-lg">
                <p className="font-semibold text-emerald-800">Application Submitted!</p>
                <p className="text-sm mt-1">Application ID: <code className="bg-white px-2 py-0.5 rounded">{submitted.id}</code></p>
                <p className="text-sm text-muted-foreground mt-2">Save this ID to track your application status.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><Label>Property UID</Label><Input required value={form.propertyUid} onChange={(e) => setForm({ ...form, propertyUid: e.target.value })} /></div>
                <div><Label>Applicant Name</Label><Input required value={form.applicantName} onChange={(e) => setForm({ ...form, applicantName: e.target.value })} /></div>
                <div><Label>Mobile Number</Label><Input value={form.applicantMobile} onChange={(e) => setForm({ ...form, applicantMobile: e.target.value })} /></div>
                <div>
                  <Label>Request Type</Label>
                  <select className="flex h-10 w-full rounded-md border px-3 text-sm" value={form.requestType} onChange={(e) => setForm({ ...form, requestType: e.target.value })}>
                    <option value="NAME_CORRECTION">Name Correction</option>
                    <option value="REASSESSMENT">Reassessment</option>
                    <option value="RECLASSIFICATION">Property Reclassification</option>
                  </select>
                </div>
                <div><Label>Description</Label><textarea className="flex w-full rounded-md border px-3 py-2 text-sm min-h-[80px]" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
                {error && <p className="text-destructive text-sm">{error}</p>}
                <Button type="submit">Submit Application</Button>
              </form>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Track Application</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleTrack} className="space-y-4">
              <div><Label>Application ID</Label><Input required value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="Enter application ID" /></div>
              <Button type="submit">Track Status</Button>
            </form>
            {trackResult && (
              <div className="mt-4 p-4 bg-accent rounded-lg text-sm space-y-1">
                <p><strong>Status:</strong> <span className="text-primary font-medium">{trackResult.status.replace("_", " ")}</span></p>
                <p><strong>Type:</strong> {trackResult.requestType.replace("_", " ")}</p>
                <p><strong>Submitted:</strong> {new Date(trackResult.createdAt).toLocaleDateString("en-IN")}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
