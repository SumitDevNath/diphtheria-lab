import { useMemo, useState, type ReactNode } from "react";
import { FORM_RULES } from "../constants/fieldRequirements";

import {
  createInitialFormData,
  createSequelae,
} from "../constants/initialValues";

import { RECEIPT_FIELDS } from "../constants/specimenConditionConstants";

import {
  DiphtheriaLabFormContext,
  type LabFormContextValue,
} from "../hooks/useDiphtheriaLabForm";

import {
  createSpecimenReceipt,
  isDispatched,
  receiptPath,
  validateSpecimenReceipt,
} from "../utils/specimenReceipt";

import { isFieldPath } from "../utils/applicability";

import type {
  CaseContext,
  DiphtheriaLabFormData,
  FieldPath,
  FormErrors,
} from "../types/diphtheriaLab.types";

interface Props {
  children: ReactNode;
  initialData?: DiphtheriaLabFormData;
  caseContext?: CaseContext;
  readOnly?: boolean;
}

interface State {
  data: DiphtheriaLabFormData;
  errors: FormErrors;
}

const emptyCase: CaseContext = {};

const isFollowUp = (key: string) => key.startsWith("thirtyDayFollowUp.");

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function writeField(
  data: DiphtheriaLabFormData,
  path: FieldPath,
  value: unknown,
) {
  const keys = path.split(".");
  const last = keys.pop();
  let target: unknown = data;

  for (const key of keys) {
    if (!isObject(target) || !Object.hasOwn(target, key)) {
      throw new Error(`Invalid field path: ${path}`);
    }

    target = target[key];
  }

  if (!last || !isObject(target) || !Object.hasOwn(target, last)) {
    throw new Error(`Invalid field path: ${path}`);
  }

  target[last] = structuredClone(value);
}

function normalize(
  { data, errors }: State,
  previous?: DiphtheriaLabFormData,
): State {
  const specimen = data.specimenCollection;

  if (specimen.records.some(isDispatched)) {
    specimen.specimensCollected = "yes";
  }

  if (specimen.specimensCollected !== "yes") {
    for (const key of Object.keys(errors)) {
      if (
        key.startsWith("specimenCollection.") &&
        key !== "specimenCollection.specimensCollected" &&
        isFieldPath(key)
      ) {
        delete errors[key];
      }
    }
  }

  for (const record of specimen.records) {
    if (record.receipt && !record.receipt.transportMedia.includes("other")) {
      record.receipt.otherTransportMedia = "";
      delete errors[receiptPath(record.id, "otherTransportMedia")];
    }
  }

  const discharge = data.dischargeDetails;

  discharge.outcomes = selectOutcomes(
    previous?.dischargeDetails.outcomes ?? [],
    discharge.outcomes,
    FORM_RULES.dischargeOutcomeMode,
  );

  data.thirtyDayFollowUp.outcomes = selectOutcomes(
    previous?.thirtyDayFollowUp.outcomes ?? [],
    data.thirtyDayFollowUp.outcomes,
    FORM_RULES.followUpOutcomeMode,
  );

  if (!discharge.outcomes.includes("referred")) {
    discharge.referredTo = "";
    discharge.referralDate = "";
    delete errors["dischargeDetails.referredTo"];
    delete errors["dischargeDetails.referralDate"];
  }

  for (const section of ["dischargeDetails", "thirtyDayFollowUp"] as const) {
    const row = data[section];

    if (!row.outcomes.includes("death")) {
      row.deathDate = "";
      row.causeOfDeath = "";
      delete errors[`${section}.deathDate`];
      delete errors[`${section}.causeOfDeath`];
    }

    if (!row.outcomes.includes("sequelae")) {
      row.sequelae = createSequelae();
      delete errors[`${section}.sequelae.selected`];
    }

    if (!row.sequelae.selected.includes("other")) {
      row.sequelae.other = "";
      delete errors[`${section}.sequelae.other`];
    }
  }

  return { data, errors };
}

function selectOutcomes<T extends string>(
  previous: T[],
  next: T[],
  mode: "single" | "multiple",
): T[] {
  const unique = [...new Set(next)];

  if (mode === "multiple") {
    return unique;
  }

  const selected = unique.find((item) => !previous.includes(item)) ?? unique[0];

  return selected ? [selected] : [];
}

export function DiphtheriaLabFormProvider({
  children,
  initialData,
  caseContext = emptyCase,
  readOnly = false,
}: Props) {
  const [initial] = useState(() =>
    normalize({
      data: structuredClone(initialData ?? createInitialFormData()),
      errors: {},
    }),
  );

  const [state, setState] = useState(() => structuredClone(initial));

  const followUpApplicable = caseContext.followUpApplicable ?? true;

  if (!followUpApplicable && Object.keys(state.errors).some(isFollowUp)) {
    const errors = Object.fromEntries(
      Object.entries(state.errors).filter(([key]) => !isFollowUp(key)),
    );

    setState({
      ...state,
      errors,
    });
  }

  const value = useMemo<LabFormContextValue>(() => {
    return {
      ...state,
      readOnly,
      caseContext,
      followUpApplicable,

      setField(path, input) {
        if (readOnly) return;

        if (!followUpApplicable && isFollowUp(path)) {
          return;
        }

        setState((prev) => {
          const next = structuredClone(prev);

          if (path === "specimenCollection.records") {
            const existing = prev.data.specimenCollection.records;

            const records = input.map((record) => {
              const old = existing.find((item) => item.id === record.id);

              return old && isDispatched(old) ? old : record;
            });

            for (const old of existing.filter(isDispatched)) {
              if (!records.some((item) => item.id === old.id)) {
                records.push(old);
              }
            }

            writeField(next.data, path, records);
          } else {
            writeField(next.data, path, input);
          }

          delete next.errors[path];

          return normalize(next, prev.data);
        });
      },

      updateReceipt(id, changes) {
        if (readOnly) return;

        setState((prev) => {
          const next = structuredClone(prev);

          const record = next.data.specimenCollection.records.find(
            (item) => item.id === id,
          );

          if (
            !record ||
            !isDispatched(record) ||
            record.receipt?.confirmed ||
            record.status === "rejected"
          ) {
            return prev;
          }

          record.receipt = {
            ...(record.receipt ?? createSpecimenReceipt(id)),

            ...changes,
          };

          const receiptErrors = validateSpecimenReceipt(record, record.receipt);

          for (const field of RECEIPT_FIELDS) {
            const path = receiptPath(id, field);

            if (!receiptErrors[field]) {
              delete next.errors[path];
            } else if (next.errors[path]) {
              next.errors[path] = receiptErrors[field];
            }
          }

          return next;
        });
      },

      confirmReceipt(id) {
        if (readOnly) return;

        setState((prev) => {
          const next = structuredClone(prev);

          const record = next.data.specimenCollection.records.find(
            (item) => item.id === id,
          );

          if (
            !record ||
            !isDispatched(record) ||
            !record.receipt ||
            record.receipt.confirmed ||
            record.status === "rejected"
          ) {
            return prev;
          }

          const errors = validateSpecimenReceipt(record, record.receipt);

          if (Object.keys(errors).length > 0) {
            return prev;
          }

          record.receipt.confirmed = true;

          if (record.receipt.disposition === "rejected") {
            record.status = "rejected";
          }

          for (const field of RECEIPT_FIELDS) {
            delete next.errors[receiptPath(id, field)];
          }

          return next;
        });
      },

      setErrors(nextErrors) {
        if (readOnly) return;

        setState((prev) =>
          normalize(
            structuredClone({
              data: prev.data,
              errors: nextErrors,
            }),
          ),
        );
      },

      clearError(path) {
        if (readOnly) return;

        setState((prev) => {
          const remaining = {
            ...prev.errors,
          };

          delete remaining[path];

          return {
            ...prev,
            errors: remaining,
          };
        });
      },

      resetForm() {
        if (!readOnly) {
          setState(structuredClone(initial));
        }
      },
    };
  }, [state, readOnly, caseContext, followUpApplicable, initial]);

  return (
    <DiphtheriaLabFormContext.Provider value={value}>
      {children}
    </DiphtheriaLabFormContext.Provider>
  );
}
