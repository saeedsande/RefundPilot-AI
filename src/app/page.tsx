"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [orderId, setOrderId] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Ready");

  const submitRefund = async () => {
    if (!orderId) return;

    try {
      setLoading(true);

      setStatus("Searching CRM...");

      await new Promise((resolve) =>
        setTimeout(resolve, 500)
      );

      setStatus("Validating Refund Policy...");

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
        }),
      });

      const data = await res.json();

      setStatus("Decision Generated");

      setMessages((prev) => [
        ...prev,
        {
          role: "user",
          content: `Check refund for ${orderId}`,
        },
        {
          role: "assistant",
          content:
            data.aiResponse || "No response received.",
        },
      ]);

      setOrderId("");
    } catch (error) {
      console.error(error);

      setStatus("Error");

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong while processing your request.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">

      {/* Header */}
      <div className="flex justify-between items-center px-8 py-5 border-b border-zinc-800">

        <div>
          <h1 className="text-4xl font-bold">
            RefundPilot AI
          </h1>

          <p className="text-zinc-400 text-lg">
            AI Customer Support Agent
          </p>

          <div className="mt-2 flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                status === "Error"
                  ? "bg-red-500"
                  : "bg-green-500 animate-pulse"
              }`}
            />

            <span
              className={`text-sm font-medium ${
                status === "Error"
                  ? "text-red-400"
                  : "text-green-400"
              }`}
            >
              {status}
            </span>
          </div>
        </div>

        <a
          href="/admin"
          className="bg-zinc-800 px-5 py-3 rounded-xl hover:bg-zinc-700 transition"
        >
          Admin Dashboard
        </a>

      </div>

      {/* Main Layout */}
      <div className="grid lg:grid-cols-12 gap-6 p-6">

        {/* LEFT PANEL */}
        <div className="lg:col-span-3 space-y-4">

          <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <h2 className="text-2xl font-bold mb-3">
              AI Refund Agent
            </h2>

            <div className="space-y-3 text-zinc-300">
              <p>✓ Customer CRM</p>
              <p>✓ Refund Validation</p>
              <p>✓ AI Decision Engine</p>
              <p>✓ Audit Logging</p>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <h2 className="text-2xl font-bold mb-3">
              Agent Workflow
            </h2>

            <div className="space-y-2 text-zinc-300">
              <p>1️⃣ Receive Request</p>
              <p>2️⃣ Lookup CRM</p>
              <p>3️⃣ Validate Policy</p>
              <p>4️⃣ AI Decision</p>
              <p>5️⃣ Generate Response</p>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <h2 className="text-2xl font-bold mb-3">
              Refund Policy
            </h2>

            <div className="space-y-2 text-zinc-300 text-sm">
              <p>✓ Refund within 30 days</p>
              <p>✓ Order must exist</p>
              <p>✗ Digital products</p>
              <p>✗ Damaged products</p>
              <p>✓ Audit logs maintained</p>
            </div>
          </div>

        </div>

        {/* CHAT SECTION */}
        <div className="lg:col-span-9">

          <div className="mb-4">
            <h2 className="text-3xl font-bold">
              AI Support Chat
            </h2>

            <p className="text-zinc-400">
              Enter an Order ID to check refund eligibility
            </p>
          </div>

          {/* Chat Window */}
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5 h-[520px] overflow-y-auto">

            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-center">

                <div>
                  <h3 className="text-3xl font-semibold mb-3">
                    Welcome to RefundPilot AI
                  </h3>

                  <p className="text-zinc-400">
                    Try ORD001, ORD003, ORD007
                  </p>
                </div>

              </div>
            ) : (
              <div className="space-y-4">

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl p-4 ${
                        message.role === "user"
                          ? "bg-blue-600"
                          : "bg-zinc-800 border border-zinc-700"
                      }`}
                    >
                      <p className="font-semibold mb-2">
                        {message.role === "user"
                          ? "You"
                          : "RefundPilot AI"}
                      </p>

                      <div className="whitespace-pre-wrap">
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            )}

          </div>

          {/* Input */}
          <div className="flex gap-3 mt-4">

            <input
              value={orderId}
              onChange={(e) =>
                setOrderId(e.target.value)
              }
              placeholder="Enter Order ID (ORD001)"
              className="flex-1 p-4 rounded-xl bg-zinc-900 border border-zinc-700 focus:outline-none focus:border-blue-500"
            />

            <button
              onClick={submitRefund}
              disabled={loading}
              className="bg-white text-black px-8 rounded-xl font-semibold hover:bg-gray-200 transition disabled:opacity-60"
            >
              {loading
                ? "🤖 Processing..."
                : "Send"}
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}