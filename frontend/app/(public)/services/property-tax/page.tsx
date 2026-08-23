"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

interface PropertyResult {
  uid: number;
  uniqueId: string;
  ownerName: string;
  propertyAddress: string;
  ward: string;
  propertyCategory: string;
  houseTaxRs: number;
  waterTaxRs: number;
  dueAmount: number;
}

export default function PropertyTaxPage() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<PropertyResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await api<PropertyResult>(`/api/properties/public/search?search=${encodeURIComponent(search)}`);
      setResult(data);
    } catch {
      setError("Property not found. Please check your UID or address.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-4">Property Tax</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Automated property tax assessment, demand generation, payment tracking, and defaulter management for all properties in Uruwa Bazar Nagar Panchayat.
      </p>

      <Card className="max-w-xl mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Check Your Dues</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Enter UID or property address"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              required
            />
            <Button type="submit" disabled={loading}>{loading ? "Searching..." : "Search"}</Button>
          </form>
          {error && <p className="text-destructive text-sm mt-3">{error}</p>}
          {result && (
            <div className="mt-4 p-4 bg-accent rounded-lg space-y-2 text-sm">
              <p><strong>UID:</strong> {result.uid} ({result.uniqueId})</p>
              <p><strong>Owner:</strong> {result.ownerName}</p>
              <p><strong>Address:</strong> {result.propertyAddress}</p>
              <p><strong>Ward:</strong> {result.ward}</p>
              <p><strong>House Tax:</strong> {formatCurrency(result.houseTaxRs)}</p>
              <p><strong>Water Tax:</strong> {formatCurrency(result.waterTaxRs)}</p>
              <p className="text-lg font-semibold text-primary"><strong>Due Amount:</strong> {formatCurrency(result.dueAmount)}</p>
              <Button asChild className="mt-2">
                <Link href={`/services/payments?uid=${result.uid}`}>Pay Now</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        {["Assessment", "Demand Generation", "Defaulter Management"].map((title) => (
          <div key={title} className="rounded-xl border p-6">
            <h3 className="font-semibold text-secondary mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">
              {title === "Assessment" && "Properties assessed based on area, construction type, and category with pre-computed tax values."}
              {title === "Demand Generation" && "Annual tax demands generated automatically from assessed property records."}
              {title === "Defaulter Management" && "Track unpaid dues and send automated reminders to property owners."}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
