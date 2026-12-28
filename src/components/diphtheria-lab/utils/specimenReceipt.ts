import {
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
    transportMedia: [],
    otherTransportMedia: "",
    coldChain: null,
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
  return Boolean(
    receipt.confirmed ||
    receipt.dateReceived ||
    receipt.disposition ||
    receipt.transportMedia.length > 0 ||
    receipt.coldChain !== null ||
    receipt.observations.trim(),
  );
}

export function validateSpecimenReceipt(
  record: SpecimenRecord,
  receipt: SpecimenReceipt,
): ReceiptErrors {
  const errors: ReceiptErrors = {};
  if (!isDispatched(record)) return errors;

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

  if (
    RECEIPT_REQUIREMENTS.transportMedia.required &&
    receipt.transportMedia.length === 0
  ) {
    errors.transportMedia = "Select at least one transport medium.";
  }

  if (RECEIPT_REQUIREMENTS.coldChain.required && receipt.coldChain === null) {
    errors.coldChain = "Select Yes or No.";
  }

  if (
    receipt.transportMedia.includes("other") &&
    RECEIPT_REQUIREMENTS.otherTransportMedia.required &&
    !receipt.otherTransportMedia.trim()
  ) {
    errors.otherTransportMedia = "Specify the other transport medium.";
  }

  if (receipt.disposition === null) {
    errors.disposition = "Select a disposition.";
  }

  if (receipt.disposition === "rejected" && !receipt.observations.trim()) {
    errors.observations = "Enter the reason for rejection.";
  }

  return errors;
}
