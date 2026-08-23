"use client";

import { getApiUrl } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  function download(type: string) {
    const token = localStorage.getItem("accessToken");
    fetch(`${getApiUrl("/api/reports/export")}?type=${type}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `property-report.${type}`;
        a.click();
        URL.revokeObjectURL(url);
      });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-secondary">Reports & Export</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle className="text-base">CSV Export</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Download all property records as CSV</p>
            <Button onClick={() => download("csv")}>Export CSV</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Excel Export</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Download all property records as Excel</p>
            <Button onClick={() => download("xlsx")}>Export Excel</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Tax Summary</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">View tax summary on the dashboard</p>
            <Button variant="outline" asChild><a href="/dashboard">Go to Dashboard</a></Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
