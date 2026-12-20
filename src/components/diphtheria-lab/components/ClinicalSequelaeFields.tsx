import { Box, FormHelperText } from "@mui/material";
import { CLINICAL_SEQUELAE } from "../constants/clinicalSequelaeConstants";
import type {
  ClinicalSequela,
  ClinicalSequelae,
} from "../types/diphtheriaLab.types";
import CheckboxGroup from "../fields/CheckboxGroup";
import TextInputField from "../fields/TextInputField";

export interface ClinicalSequelaeFieldsProps {
  label?: string;
  name?: string;
  value: ClinicalSequelae;
  onSelectionChange: (selected: ClinicalSequela[]) => void;
  onOtherChange: (value: string) => void;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  otherError?: string;
  required?: boolean;
}

export default function ClinicalSequelaeFields({
  label = "Clinical sequela",
  name = "clinical-sequelae",
  value,
  onSelectionChange,
  onOtherChange,
  disabled = false,
  readOnly = false,
  error,
  otherError,
  required = false,
}: ClinicalSequelaeFieldsProps) {
  const otherSelected = value.selected.includes("other");

  return (
    <Box sx={{ minWidth: 0 }}>
      <CheckboxGroup
        label={label}
        name={name}
        options={CLINICAL_SEQUELAE}
        value={value.selected}
        onChange={onSelectionChange}
        disabled={disabled}
        readOnly={readOnly}
        error={Boolean(error)}
        helperText={error}
        compact
      />

      {otherSelected && (
        <Box sx={{ mt: 1, maxWidth: 420 }}>
          <TextInputField
            label="Other, specify"
            value={value.other}
            onChange={onOtherChange}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            error={Boolean(otherError)}
            helperText={otherError}
          />
        </Box>
      )}

      {!otherSelected && otherError && (
        <FormHelperText error>{otherError}</FormHelperText>
      )}
    </Box>
  );
}
