import { customers } from "@/data/customers";
import { addLog } from "./logger";
import { addReasoningLog } from "./reasoning";

export function findCustomer(orderId: string) {
  addLog(`Searching customer for ${orderId}`);

  addReasoningLog(
    `Tool Call → findCustomer(${orderId})`
  );

  return customers.find(
    (customer) =>
      customer.orderId.toLowerCase() ===
      orderId.toLowerCase()
  );
}

export function validateRefund(customer: any) {
  addLog("Validating refund policy");

  addReasoningLog(
    "Tool Call → validateRefund()"
  );

  const purchaseDate = new Date(
    customer.purchaseDate
  );

  const today = new Date();

  const diffDays = Math.floor(
    (today.getTime() -
      purchaseDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  // Rule 1: Older than 30 days
  if (diffDays > 30) {
    addReasoningLog(
      "Decision → DENIED (Older than 30 days)"
    );

    return {
      approved: false,
      reason:
        "Refund denied. Purchase is older than 30 days.",
    };
  }

  // Rule 2: Digital product
  if (customer.digitalProduct) {
    addReasoningLog(
      "Decision → DENIED (Digital Product)"
    );

    return {
      approved: false,
      reason:
        "Refund denied. Digital products are non-refundable.",
    };
  }

  // Rule 3: Damaged product
  if (customer.damaged) {
    addReasoningLog(
      "Decision → DENIED (Damaged Product)"
    );

    return {
      approved: false,
      reason:
        "Refund denied. Damaged products are not eligible.",
    };
  }

  // Approved
  addReasoningLog(
    "Decision → APPROVED"
  );

  return {
    approved: true,
    reason:
      "Refund approved according to policy.",
  };
}