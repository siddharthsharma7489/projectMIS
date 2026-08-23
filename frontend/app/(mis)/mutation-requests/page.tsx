"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";

interface MutationRequest {
  id: string;
  applicantName: string;
  requestType: string;
  status: string;
  description: string;
  createdAt: string;
  property: { uid: number; ownerName: string; propertyCategory: string };
}

export default function MutationRequestsPage() {
  const [requests, setRequests] = useState<MutationRequest[]>([]);

  useEffect(() => { load(); }, []);

  function load() {
    api<MutationRequest[]>("/api/mutation-requests").then(setRequests).catch(console.error);
  }

  async function updateStatus(id: string, status: string) {
    await api(`/api/mutation-requests/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    load();
  }

  const statusColors: Record<string, string> = {
    SUBMITTED: "bg-blue-100 text-blue-800",
    UNDER_REVIEW: "bg-yellow-100 text-yellow-800",
    APPROVED: "bg-green-100 text-green-800",
    REJECTED: "bg-red-100 text-red-800",
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-secondary">Mutation Requests</h1>
      <div className="rounded-lg border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3">Applicant</th>
              <th className="text-left p-3">Property UID</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="p-3">{r.applicantName}</td>
                <td className="p-3">{r.property?.uid}</td>
                <td className="p-3">{r.requestType.replace("_", " ")}</td>
                <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${statusColors[r.status]}`}>{r.status.replace("_", " ")}</span></td>
                <td className="p-3">{new Date(r.createdAt).toLocaleDateString("en-IN")}</td>
                <td className="p-3 space-x-1">
                  {r.status === "SUBMITTED" && <Button size="sm" variant="outline" onClick={() => updateStatus(r.id, "UNDER_REVIEW")}>Review</Button>}
                  {r.status === "UNDER_REVIEW" && (
                    <>
                      <Button size="sm" onClick={() => updateStatus(r.id, "APPROVED")}>Approve</Button>
                      <Button size="sm" variant="destructive" onClick={() => updateStatus(r.id, "REJECTED")}>Reject</Button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {requests.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No mutation requests</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
