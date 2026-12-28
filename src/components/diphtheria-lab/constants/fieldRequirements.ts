import type { FieldRequirements } from "../types/diphtheriaLab.types";

// Provisional. Omitted paths are optional.
export const FIELD_REQUIREMENTS: Readonly<FieldRequirements> = {
  "dischargeDetails.sequelae.other": true,
  "thirtyDayFollowUp.sequelae.other": true,
};

type SelectionMode = "single" | "multiple";

export const FORM_RULES: {
  dischargeOutcomeMode: SelectionMode;
  followUpOutcomeMode: SelectionMode;
  requireResultDateWhenNotProcessed: boolean;
} = {
  dischargeOutcomeMode: "multiple",
  followUpOutcomeMode: "multiple",
  requireResultDateWhenNotProcessed: false,
};
