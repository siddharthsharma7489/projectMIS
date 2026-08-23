"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function PaymentForm() {
  const searchParams = useSearchParams();
  const [uid, setUid] = useState(searchParams.get("uid") || "");
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("UPI");
  const [receipt, setReceipt] = useState<{ id: string; transactionRef: string; amount: number; paidAt: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const payment = await api<{ id: string; transactionRef: string; amount: number; paidAt: string }>(
        "/api/payments",
        { method: "POST", body: JSON.stringify({ propertyUid: parseInt(uid), amount: parseFloat(amount), mode }) }
      );
      setReceipt(payment);
    } catch {
      alert("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (receipt) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6 text-center space-y-3">
          <div className="text-4xl">✓</div>
          <h2 className="text-xl font-bold text-emerald-700">Payment Successful</h2>
          <p className="text-sm text-muted-foreground">Sandbox/Demo Payment — Not a real transaction</p>
          <div className="text-left bg-accent p-4 rounded-lg text-sm space-y-1">
            <p><strong>Receipt ID:</strong> {receipt.id}</p>
            <p><strong>Transaction Ref:</strong> {receipt.transactionRef}</p>
            <p><strong>Amount:</strong> {formatCurrency(receipt.amount)}</p>
            <p><strong>Date:</strong> {new Date(receipt.paidAt).toLocaleString("en-IN")}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Mock Payment Gateway</CardTitle>
        <p className="text-xs text-muted-foreground">Sandbox demo — replace with Razorpay/PayU when credentials are available</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handlePay} className="space-y-4">
          <div><Label>Property UID</Label><Input required value={uid} onChange={(e) => setUid(e.target.value)} /></div>
          <div><Label>Amount (₹)</Label><Input required type="number" value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
          <div>
            <Label>Payment Mode</Label>
            <select className="flex h-10 w-full rounded-md border px-3 text-sm" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="UPI">UPI</option>
              <option value="CARD">Credit/Debit Card</option>
              <option value="NETBANKING">Net Banking</option>
            </select>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Processing..." : "Pay Now (Demo)"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function PaymentsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-secondary mb-4 text-center">Online Payments</h1>
      <p className="text-muted-foreground mb-8 text-center max-w-xl mx-auto">
        Pay your property tax and water charges online. Secure payment gateway integration (demo mode).
      </p>
      <Suspense fallback={<div className="text-center">Loading...</div>}>
        <PaymentForm />
      </Suspense>
    </div>
  );
}
