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
] as const;

export interface ReceiptRequirements {
  required: boolean;
}

export const RECEIPT_REQUIREMENTS: Record<ConditionKey, ReceiptRequirements> = {
  correctlyLabelled: {
    required: true,
  },
  appropriateTransportMedium: {
    required: true,
  },
  appropriateTemperature: {
    required: true,
  },
  containerIntact: {
    required: true,
  },
};

export const RECEIPT_FIELDS = [
  "dateReceived",
  ...CONDITION_QUESTIONS.map(({ key }) => key),
  "observations",
  "disposition",
] satisfies (keyof ReceiptInput)[];
