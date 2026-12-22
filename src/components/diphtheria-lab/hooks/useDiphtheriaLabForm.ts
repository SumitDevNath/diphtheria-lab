import { createContext, useContext } from "react";
import type {
  CaseContext,
  DiphtheriaLabFormData,
  FieldPath,
  FormErrors,
  ReceiptInput,
} from "../types/diphtheriaLab.types";

type ValueAt<T, P extends string> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? ValueAt<T[K], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;

type FieldChange = {
  [P in FieldPath]: [path: P, value: ValueAt<DiphtheriaLabFormData, P>];
}[FieldPath];

export interface LabFormContextValue {
  data: DiphtheriaLabFormData;
  errors: FormErrors;
  readOnly: boolean;
  caseContext: CaseContext;
  followUpApplicable: boolean;
  setField: (...change: FieldChange) => void;
  updateReceipt: (id: string, changes: Partial<ReceiptInput>) => void;
  confirmReceipt: (id: string) => void;
  setErrors: (errors: FormErrors) => void;
  clearError: (path: FieldPath) => void;
  resetForm: () => void;
}

export const DiphtheriaLabFormContext =
  createContext<LabFormContextValue | null>(null);

export function useDiphtheriaLabForm() {
  const context = useContext(DiphtheriaLabFormContext);

  if (context === null) {
    throw new Error(
      "useDiphtheriaLabForm must be used inside DiphtheriaLabFormProvider.",
    );
  }

  return context;
}
