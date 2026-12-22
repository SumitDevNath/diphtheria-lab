import {
  CONDITION_QUESTIONS,
  RECEIPT_FIELDS,
  RECEIPT_REQUIREMENTS,
} from "../constants/specimenConditionConstants";

import type {
  ReceiptErrorPath,
  ReceiptErrors,
  ReceiptField,
  SpecimenReceipt,
  SpecimenRecord,
} from "../types/diphtheriaLab.types";

import { isDateBefore, isFutureDate, parseDate } from "./dateUtils";

export function createSpecimenReceipt(id: string): SpecimenReceipt {
  return {
    specimenRecordId: id,
    dateReceived: "",
    correctlyLabelled: null,
    appropriateTransportMedium: null,
    appropriateTemperature: null,
    containerIntact: null,
    observations: "",
    disposition: null,
    confirmed: false,
  };
}

export function isDispatched(record: SpecimenRecord): boolean {
  return record.status !== "draft" && Boolean(record.dateSentToLab);
}

export function receiptPath(id: string, field: ReceiptField): ReceiptErrorPath {
  return `specimenReceipt.${id}.${field}`;
}

export function isReceiptErrorPath(path: string): path is ReceiptErrorPath {
  return (
    path.startsWith("specimenReceipt.") &&
    RECEIPT_FIELDS.some((field) => path.endsWith(`.${field}`))
  );
}

export function hasReceiptActivity(receipt: SpecimenReceipt): boolean {
  return (
    receipt.confirmed ||
    Boolean(
      receipt.dateReceived ||
      receipt.disposition ||
      receipt.observations.trim() ||
      CONDITION_QUESTIONS.some(({ key }) => receipt[key] !== null),
    )
  );
}

export function validateSpecimenReceipt(
  record: SpecimenRecord,
  receipt: SpecimenReceipt,
): ReceiptErrors {
  const errors: ReceiptErrors = {};

  if (!isDispatched(record)) {
    return errors;
  }

  if (
    !parseDate(record.dateCollected) ||
    !parseDate(record.dateSentToLab) ||
    isFutureDate(record.dateCollected) ||
    isFutureDate(record.dateSentToLab) ||
    isDateBefore(record.dateSentToLab, record.dateCollected)
  ) {
    errors.dateReceived =
      "Collection and dispatch dates must be valid before receipt.";
  } else if (!parseDate(receipt.dateReceived)) {
    errors.dateReceived = receipt.dateReceived
      ? "Enter a valid date in DD-MM-YYYY format."
      : "Date received is required.";
  } else if (isFutureDate(receipt.dateReceived)) {
    errors.dateReceived = "Future dates are not allowed.";
  } else if (
    isDateBefore(receipt.dateReceived, record.dateCollected) ||
    isDateBefore(receipt.dateReceived, record.dateSentToLab)
  ) {
    errors.dateReceived = "Receipt must not precede collection or dispatch.";
  }

  for (const { key } of CONDITION_QUESTIONS) {
    const rule = RECEIPT_REQUIREMENTS[key];

    if (receipt[key] === null && rule.required) {
      errors[key] = "Select an answer.";
    }

    if (receipt[key] === "unknown" && !rule.allowUnknown) {
      errors[key] = "Unknown is not permitted for this check.";
    }
  }

  if (receipt.disposition === null) {
    errors.disposition = "Select a disposition.";
  }

  if (receipt.disposition === "rejected" && !receipt.observations.trim()) {
    errors.observations = "Enter the reason for rejection.";
  }

  return errors;
}
