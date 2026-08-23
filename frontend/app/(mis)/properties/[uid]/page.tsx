"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PropertyDetail {
  uid: number;
  uniqueId: string;
  ownerName: string;
  ownerMobile: string;
  propertyAddress: string;
  ward: string;
  propertyCategory: string;
  propertyType: string;
  constructionType: string;
  areaSqft: number;
  houseTaxRs: number;
  waterTaxRs: number;
  dueAmount: number;
  paidAmount: number;
  latitude: number;
  longitude: number;
  waterSource: string;
  noOfRooms: number;
}

export default function PropertyDetailPage() {
  const params = useParams();
  const [property, setProperty] = useState<PropertyDetail | null>(null);

  useEffect(() => {
    api<PropertyDetail>(`/api/properties/${params.uid}`).then(setProperty).catch(console.error);
  }, [params.uid]);

  if (!property) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-secondary">Property #{property.uid}</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">House Tax</p><p className="text-xl font-bold">{formatCurrency(property.houseTaxRs)}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">Water Tax</p><p className="text-xl font-bold">{formatCurrency(property.waterTaxRs)}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs text-muted-foreground">Due Amount</p><p className="text-xl font-bold text-primary">{formatCurrency(property.dueAmount)}</p></CardContent></Card>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Owner Details</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-2">
            <p><strong>Name:</strong> {property.ownerName}</p>
            <p><strong>Mobile:</strong> {property.ownerMobile}</p>
            <p><strong>Address:</strong> {property.propertyAddress}</p>
            <p><strong>Ward:</strong> {property.ward}</p>
            <p><strong>Unique ID:</strong> {property.uniqueId}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Property Details</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-2">
            <p><strong>Category:</strong> {property.propertyCategory}</p>
            <p><strong>Type:</strong> {property.propertyType}</p>
            <p><strong>Construction:</strong> {property.constructionType}</p>
            <p><strong>Area:</strong> {property.areaSqft} sq ft</p>
            <p><strong>Rooms:</strong> {property.noOfRooms}</p>
            <p><strong>Water Source:</strong> {property.waterSource}</p>
            <p><strong>Coordinates:</strong> {property.latitude}, {property.longitude}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
