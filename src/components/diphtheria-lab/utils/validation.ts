import { FIELD_REQUIREMENTS, FORM_RULES } from "../constants/fieldRequirements";

import { RECEIPT_FIELDS } from "../constants/specimenConditionConstants";

import type {
  CaseContext,
  DiphtheriaLabFormData,
  FieldPath,
  FieldRequirements,
  FormErrors,
} from "../types/diphtheriaLab.types";

import { isFieldApplicable, isFieldPath } from "./applicability";

import { isDateBefore, isFutureDate, isValidDate } from "./dateUtils";

import {
  hasReceiptActivity,
  isDispatched,
  receiptPath,
  validateSpecimenReceipt,
} from "./specimenReceipt";

const DATE_FIELDS: readonly FieldPath[] = [
  "specimenCollection.resultDate",

  "dischargeDetails.dischargeDate",
  "dischargeDetails.deathDate",
  "dischargeDetails.referralDate",
  "dischargeDetails.investigatedBy.date",
  "dischargeDetails.reportSentBy.date",
  "thirtyDayFollowUp.followUpDate",
  "thirtyDayFollowUp.deathDate",
  "thirtyDayFollowUp.followedUpBy.date",
  "thirtyDayFollowUp.reportSentBy.date",
];

function readPath(data: DiphtheriaLabFormData, path: FieldPath): unknown {
  let value: unknown = data;

  for (const segment of path.split(".")) {
    if (typeof value !== "object" || value === null) {
      return undefined;
    }

    if (!Object.hasOwn(value, segment)) {
      return undefined;
    }

    value = Reflect.get(value, segment);
  }

  return value;
}

function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim() === "";
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  return false;
}

function setError(errors: FormErrors, path: FieldPath, message: string) {
  errors[path] ??= message;
}

export interface ValidationOptions {
  caseContext?: CaseContext;
  fieldRequirements?: FieldRequirements;
}

export function validateDiphtheriaLabForm(
  data: DiphtheriaLabFormData,
  {
    caseContext,
    fieldRequirements = FIELD_REQUIREMENTS,
  }: ValidationOptions = {},
): FormErrors {
  const errors: FormErrors = {};

  for (const path of Object.keys(fieldRequirements).filter(isFieldPath)) {
    if (
      fieldRequirements[path] &&
      isFieldApplicable(path, data, caseContext) &&
      isEmpty(readPath(data, path))
    ) {
      setError(errors, path, "This field is required.");
    }
  }

  if (
    data.specimenCollection.specimensCollected === "yes" &&
    FORM_RULES.requireResultDateWhenNotProcessed &&
    data.specimenCollection.labResult === "not_processed" &&
    data.specimenCollection.resultDate.trim() === ""
  ) {
    setError(
      errors,
      "specimenCollection.resultDate",
      "Date of results is required for this result selection.",
    );
  }

  for (const path of DATE_FIELDS) {
    const value = readPath(data, path);

    if (
      typeof value !== "string" ||
      !isFieldApplicable(path, data, caseContext)
    ) {
      continue;
    }

    if (!isValidDate(value)) {
      setError(errors, path, "Enter a valid date in DD-MM-YYYY format.");
    } else if (isFutureDate(value)) {
      setError(errors, path, "Future dates are not allowed.");
    }
  }

  const specimen = data.specimenCollection;

  if (specimen.specimensCollected === "yes") {
    if (specimen.records.length === 0) {
      setError(errors, "specimenCollection.records", "Add a specimen.");
    }

    for (const record of specimen.records) {
      if (
        !record.type ||
        !record.dateCollected ||
        !record.dateSentToLab ||
        !isValidDate(record.dateCollected) ||
        !isValidDate(record.dateSentToLab) ||
        isFutureDate(record.dateCollected) ||
        isFutureDate(record.dateSentToLab) ||
        isDateBefore(record.dateSentToLab, record.dateCollected)
      ) {
        setError(
          errors,
          "specimenCollection.records",
          "Complete each specimen type and valid collection and sent dates in order.",
        );
        break;
      }
    }

    if (
      specimen.records.some((record) =>
        isDateBefore(
          specimen.resultDate,
          record.dateSentToLab || record.dateCollected,
        ),
      )
    ) {
      setError(
        errors,
        "specimenCollection.resultDate",
        "Date of results must not precede specimen collection or dispatch.",
      );
    }
  }

  for (const record of specimen.records) {
    if (
      !isDispatched(record) ||
      !record.receipt ||
      !hasReceiptActivity(record.receipt)
    ) {
      continue;
    }

    const receiptErrors = validateSpecimenReceipt(record, record.receipt);

    for (const field of RECEIPT_FIELDS) {
      const error = receiptErrors[field];

      if (error) {
        errors[receiptPath(record.id, field)] = error;
      }
    }
  }

  const initialDate = caseContext?.initialInvestigationDate;

  if (
    isFieldApplicable("thirtyDayFollowUp.followUpDate", data, caseContext) &&
    initialDate &&
    isDateBefore(data.thirtyDayFollowUp.followUpDate, initialDate)
  ) {
    setError(
      errors,
      "thirtyDayFollowUp.followUpDate",
      "Date of follow-up must not precede the initial investigation date.",
    );
  }

  return errors;
}
