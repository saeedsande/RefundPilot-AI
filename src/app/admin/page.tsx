"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("/api/logs");
        const data = await res.json();
        setLogs(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchLogs();

    const interval = setInterval(fetchLogs, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            RefundPilot Dashboard
          </h1>

          <p className="text-zinc-400 mt-2 text-lg">
            Real-Time AI Refund Monitoring & Analytics
          </p>
        </div>

        <a
          href="/"
          className="bg-zinc-800 px-5 py-3 rounded-xl hover:bg-zinc-700"
        >
          Back to Agent
        </a>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 p-6 rounded-2xl shadow-xl">
          <h2 className="text-zinc-300">📦 Total Requests</h2>
          <p className="text-5xl font-bold mt-3">15</p>
        </div>

        <div className="bg-gradient-to-br from-green-950 to-green-800 border border-green-700 p-6 rounded-2xl shadow-xl">
          <h2 className="text-green-200">✅ Approved</h2>
          <p className="text-5xl font-bold mt-3">6</p>
        </div>

        <div className="bg-gradient-to-br from-red-950 to-red-800 border border-red-700 p-6 rounded-2xl shadow-xl">
          <h2 className="text-red-200">❌ Denied</h2>
          <p className="text-5xl font-bold mt-3">9</p>
        </div>

        <div className="bg-gradient-to-br from-blue-950 to-blue-800 border border-blue-700 p-6 rounded-2xl shadow-xl">
          <h2 className="text-blue-200">📈 Success Rate</h2>
          <p className="text-5xl font-bold mt-3">40%</p>
        </div>

      </div>

      {/* Agent Status */}
      <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-2xl mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Agent Status
        </h2>

        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

          <span className="text-green-400 font-medium">
            Refund Agent Online
          </span>
        </div>

        <p className="text-zinc-400 mt-3">
          Customer Lookup → Policy Validation → AI Decision Generation
        </p>
      </div>

      {/* Recent Requests */}
      <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">

        <h2 className="text-3xl font-semibold mb-6">
          Sample Refund Requests
        </h2>

        <table className="w-full">

          <thead>
            <tr className="border-b border-zinc-700">
              <th className="text-left pb-4">Order</th>
              <th className="text-left pb-4">Customer</th>
              <th className="text-left pb-4">Expected Result</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-b border-zinc-800">
              <td className="py-3">ORD001</td>
              <td>John Smith</td>
              <td className="text-green-400">Approved</td>
            </tr>

            <tr className="border-b border-zinc-800">
              <td className="py-3">ORD003</td>
              <td>David Brown</td>
              <td className="text-red-400">Digital Product</td>
            </tr>

            <tr>
              <td className="py-3">ORD007</td>
              <td>James Miller</td>
              <td className="text-red-400">Older than 30 Days</td>
            </tr>

          </tbody>

        </table>
      </div>

      {/* Live Reasoning Logs */}
      <div className="mt-8">

        <h2 className="text-3xl font-semibold mb-4">
          Live Agent Reasoning Logs
        </h2>

        <div className="bg-black border border-green-700 rounded-2xl p-6 font-mono text-green-400 min-h-[250px]">

          {logs.length === 0 ? (
            <p>No logs available yet...</p>
          ) : (
            <ul className="space-y-2">
              {logs
                .slice()
                .reverse()
                .map((log, index) => (
                  <li key={index}>
                    {log}
                  </li>
                ))}
            </ul>
          )}

        </div>

      </div>

      {/* Refund Policy */}
      <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 mt-8">

        <h2 className="text-3xl font-semibold mb-6">
          Refund Policy Document
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="bg-zinc-800 p-4 rounded-lg">
            ✓ Refund within 30 days
          </div>

          <div className="bg-zinc-800 p-4 rounded-lg">
            ✓ Order must exist in CRM
          </div>

          <div className="bg-zinc-800 p-4 rounded-lg">
            ✗ Digital products non-refundable
          </div>

          <div className="bg-zinc-800 p-4 rounded-lg">
            ✗ Damaged products not eligible
          </div>

          <div className="bg-zinc-800 p-4 rounded-lg">
            ✓ Audit logs maintained
          </div>

          <div className="bg-zinc-800 p-4 rounded-lg">
            ✓ AI decision recorded
          </div>

        </div>

      </div>

    </main>
  );
}