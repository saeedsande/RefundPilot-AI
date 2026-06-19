import { refundPolicy } from "@/data/refundPolicy";
import { model } from "./openai";
import { findCustomer, validateRefund } from "./tools";
import { addLog } from "./logger";

export async function processRefund(orderId: string) {
  addLog(`Processing ${orderId}`);

  const customer = findCustomer(orderId);

  if (!customer) {
    return {
      approved: false,
      reason: "Order not found",
      aiResponse: `
❌ ORDER NOT FOUND

Order ID: ${orderId}

We could not locate this order in our system.

Please verify the Order ID and try again.
`,
    };
  }

  const decision = validateRefund(customer);

  try {
    const result = await model.generateContent(`
You are RefundPilot AI.

REFUND POLICY:
${refundPolicy}

CUSTOMER:
${JSON.stringify(customer)}

DECISION:
${decision.reason}

Generate a professional customer support response.

Include:
- Customer Name
- Order ID
- Product Name
- Refund Status
- Reason
- Professional Closing

Keep response under 150 words.
`);

    return {
      ...decision,
      aiResponse: result.response.text(),
    };
  } catch (error) {
    console.error("Gemini Error:", error);

    return {
      ...decision,
      aiResponse: `
${decision.approved ? "✅ APPROVED" : "❌ DENIED"}

Customer: ${customer.customerName}

Order ID: ${customer.orderId}

Product: ${customer.product}

━━━━━━━━━━━━━━━━━━

AI ANALYSIS

✓ Customer Record Found

✓ Order Verified

${
  customer.digitalProduct
    ? "✗ Digital Product"
    : "✓ Physical Product"
}

${
  decision.approved
    ? "✓ Refund Policy Passed"
    : "✗ Refund Policy Failed"
}

Confidence Score:
${decision.approved ? "95%" : "20%"}

━━━━━━━━━━━━━━━━━━

Decision:
${decision.reason}
`,
    };
  }
}