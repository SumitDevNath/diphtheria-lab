export const DISCHARGE_OUTCOMES = [
  { value: "well", label: "Clinically well and discharged" },
  { value: "death", label: "Death" },
  { value: "referred", label: "Referred to" },
  {
    value: "left_against_advice",
    label: "Left hospital against medical advice (e.g. DOR/DORB)",
  },
  { value: "sequelae", label: "Recovered with clinical sequela" },
] as const;
