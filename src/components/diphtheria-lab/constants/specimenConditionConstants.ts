import type { ReceiptInput } from "../types/diphtheriaLab.types";

export const CONDITION_QUESTIONS = [
  {
    key: "correctlyLabelled",
    label: "Specimen correctly labelled?",
  },
  {
    key: "appropriateTransportMedium",
    label: "Appropriate transport medium received?",
  },
  {
    key: "appropriateTemperature",
    label: "Received under appropriate temperature conditions?",
  },
  {
    key: "containerIntact",
    label: "Container intact and no leakage?",
  },
] as const;

export type ConditionKey = (typeof CONDITION_QUESTIONS)[number]["key"];

export const CONDITION_OPTIONS = [
  {
    value: "yes",
    label: "Yes",
  },
  {
    value: "no",
    label: "No",
  },
  {
    value: "unknown",
    label: "Unknown",
  },
] as const;

export interface ReceiptRequirements {
  required: boolean;

  allowUnknown: boolean;
}

export const RECEIPT_REQUIREMENTS: Record<ConditionKey, ReceiptRequirements> = {
  correctlyLabelled: {
    required: true,
    allowUnknown: true,
  },

  appropriateTransportMedium: {
    required: true,
    allowUnknown: true,
  },

  appropriateTemperature: {
    required: true,
    allowUnknown: true,
  },

  containerIntact: {
    required: true,
    allowUnknown: true,
  },
};

export const RECEIPT_FIELDS = [
  "dateReceived",

  ...CONDITION_QUESTIONS.map(({ key }) => key),

  "observations",

  "disposition",
] satisfies (keyof ReceiptInput)[];
