import { Box, Typography } from "@mui/material";
import type {
  FieldPath,
  PersonnelInformation,
} from "../types/diphtheriaLab.types";
import DateField from "../fields/DateField";
import SignatureField from "../fields/SignatureField";
import TextInputField from "../fields/TextInputField";

type PersonnelField = keyof PersonnelInformation;

export interface PersonnelInformationRowProps {
  label: string;
  fieldPrefix:
    | "dischargeDetails.investigatedBy"
    | "dischargeDetails.reportSentBy"
    | "thirtyDayFollowUp.followedUpBy"
    | "thirtyDayFollowUp.reportSentBy";
  value: PersonnelInformation;
  onChange: (field: PersonnelField, value: string) => void;
  errors?: Partial<Record<FieldPath, string>>;
  required?: Partial<Record<PersonnelField, boolean>>;
  disabled?: boolean;
  readOnly?: boolean;
}

export default function PersonnelInformationRow({
  label,
  fieldPrefix,
  value,
  onChange,
  errors = {},
  required = {},
  disabled = false,
  readOnly = false,
}: PersonnelInformationRowProps) {
  const fieldError = (field: PersonnelField) =>
    errors[`${fieldPrefix}.${field}`];

  const common = { disabled, readOnly };

  return (
    <Box
      sx={{
        minWidth: 0,
        p: { xs: 1.5, sm: 2 },
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1.5,
      }}
    >
      <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
        {label}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 1.5,
          alignItems: "start",
        }}
      >
        <TextInputField
          label="Name"
          name={`${fieldPrefix}.name`}
          value={value.name}
          onChange={(next) => onChange("name", next)}
          required={required.name}
          error={Boolean(fieldError("name"))}
          helperText={fieldError("name")}
          {...common}
        />

        <TextInputField
          label="Designation"
          name={`${fieldPrefix}.designation`}
          value={value.designation}
          onChange={(next) => onChange("designation", next)}
          required={required.designation}
          error={Boolean(fieldError("designation"))}
          helperText={fieldError("designation")}
          {...common}
        />

        <SignatureField
          name={`${fieldPrefix}.signature`}
          value={value.signature}
          onChange={(next) => onChange("signature", next)}
          required={required.signature}
          error={Boolean(fieldError("signature"))}
          helperText={fieldError("signature") ?? "Provisional text entry"}
          {...common}
        />

        <DateField
          label="Date"
          name={`${fieldPrefix}.date`}
          value={value.date}
          onChange={(next) => onChange("date", next)}
          required={required.date}
          error={Boolean(fieldError("date"))}
          helperText={fieldError("date")}
          {...common}
        />
      </Box>
    </Box>
  );
}
