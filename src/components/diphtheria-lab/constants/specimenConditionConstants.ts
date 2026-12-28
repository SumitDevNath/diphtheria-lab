import type { ReceiptInput } from "../types/diphtheriaLab.types";

// Provisional receipt requirements; adjust when the receiving laboratory SOP is confirmed.
export const RECEIPT_REQUIREMENTS = {
  transportMedia: { required: true },
  coldChain: { required: true },
  otherTransportMedia: { required: true },
} as const;

export const RECEIPT_FIELDS = [
  "dateReceived",
  "transportMedia",
  "otherTransportMedia",
  "coldChain",
  "observations",
  "disposition",
] satisfies (keyof ReceiptInput)[];
