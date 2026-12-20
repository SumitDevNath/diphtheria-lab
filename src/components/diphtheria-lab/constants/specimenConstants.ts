export const YES_NO_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
] as const;

export const SAMPLE_TYPES = [
  { value: "throat_swab", label: "throat swab" },
  { value: "nasal_swab", label: "nasal swab" },
  { value: "membrane", label: "piece of membrane" },
  { value: "skin_swab", label: "skin swab" },
] as const;

export const TRANSPORT_MEDIA = [
  { value: "amies", label: "Amies" },
  { value: "amies_charcoal", label: "Amies with charcoal" },
  { value: "other", label: "any other, specify" },
] as const;

export const LAB_RESULTS = [
  { value: "positive", label: "Positive" },
  { value: "negative", label: "Negative" },
  { value: "undetermined", label: "Undetermined" },
  { value: "not_processed", label: "Not processed" },
] as const;
