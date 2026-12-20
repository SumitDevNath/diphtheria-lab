import type { FieldRequirements } from "../types/diphtheriaLab.types";

// Provisional. Only applicable fields can be required. Omitted paths are optional.
export const FIELD_REQUIREMENTS: Readonly<FieldRequirements> = {
  "specimenCollection.otherTransportMedia": true,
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
