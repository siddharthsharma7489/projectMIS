"use client";

import { useEffect, useState } from "react";
import { api, getApiUrl } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  wardAssigned?: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "CLERK", wardAssigned: "" });

  useEffect(() => { load(); }, []);

  function load() {
    api<User[]>("/api/users").then(setUsers).catch(console.error);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    await api("/api/users", { method: "POST", body: JSON.stringify(form) });
    setShowForm(false);
    setForm({ name: "", email: "", password: "", role: "CLERK", wardAssigned: "" });
    load();
  }

  function exportReport(type: string) {
    const token = localStorage.getItem("accessToken");
    window.open(`${getApiUrl("/api/reports/export")}?type=${type}&token=${token}`, "_blank");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-secondary">User Management</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? "Cancel" : "Add User"}</Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="grid md:grid-cols-2 gap-4 p-4 border rounded-lg bg-white">
          <div><Label>Name</Label><Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><Label>Email</Label><Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><Label>Password</Label><Input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <div>
            <Label>Role</Label>
            <select className="flex h-10 w-full rounded-md border px-3 text-sm" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="SURVEYOR">Surveyor</option>
              <option value="CLERK">Clerk</option>
              <option value="OFFICER">Officer</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <Button type="submit">Create User</Button>
        </form>
      )}

      <div className="rounded-lg border bg-white overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Role</th>
              <th className="text-left p-3">Ward</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3"><span className="px-2 py-1 rounded text-xs bg-secondary/10">{u.role}</span></td>
                <td className="p-3">{u.wardAssigned ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
