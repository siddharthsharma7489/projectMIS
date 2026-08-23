"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Property {
  uid: number;
  uniqueId: string;
  ownerName: string;
  ward: string;
  propertyCategory: string;
  propertyAddress: string;
  houseTaxRs: number;
  waterTaxRs: number;
}

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [ward, setWard] = useState("");
  const [wards, setWards] = useState<{ ward: string; count: number }[]>([]);

  useEffect(() => {
    api<{ ward: string; count: number }[]>("/api/properties/wards").then(setWards).catch(console.error);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    if (search) params.set("search", search);
    if (ward) params.set("ward", ward);
    api<{ data: Property[]; total: number }>(`/api/properties?${params}`).then((res) => {
      setProperties(res.data);
      setTotal(res.total);
    }).catch(console.error);
  }, [page, search, ward]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-secondary">Properties</h1>
      <div className="flex gap-2 flex-wrap">
        <Input placeholder="Search UID, name, address..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="max-w-xs" />
        <select className="h-10 rounded-md border px-3 text-sm" value={ward} onChange={(e) => { setWard(e.target.value); setPage(1); }}>
          <option value="">All Wards</option>
          {wards.map((w) => <option key={w.ward} value={w.ward}>{w.ward} ({w.count})</option>)}
        </select>
      </div>
      <div className="rounded-lg border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3 font-medium">UID</th>
              <th className="text-left p-3 font-medium">Owner</th>
              <th className="text-left p-3 font-medium">Ward</th>
              <th className="text-left p-3 font-medium">Category</th>
              <th className="text-right p-3 font-medium">House Tax</th>
              <th className="text-right p-3 font-medium">Water Tax</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.uid} className="border-b hover:bg-gray-50">
                <td className="p-3">{p.uid}</td>
                <td className="p-3">{p.ownerName}</td>
                <td className="p-3">{p.ward}</td>
                <td className="p-3">{p.propertyCategory}</td>
                <td className="p-3 text-right">{formatCurrency(p.houseTaxRs)}</td>
                <td className="p-3 text-right">{formatCurrency(p.waterTaxRs)}</td>
                <td className="p-3"><Link href={`/properties/${p.uid}`} className="text-primary hover:underline">View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        <span className="text-sm text-muted-foreground">Page {page} of {Math.ceil(total / 20) || 1} ({total} total)</span>
        <Button variant="outline" size="sm" disabled={page * 20 >= total} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}
