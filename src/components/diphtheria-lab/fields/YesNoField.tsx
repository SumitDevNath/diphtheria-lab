import {
  FormControl,
  FormHelperText,
  FormLabel,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { YES_NO_OPTIONS } from "../constants/specimenConstants";
import type { YesNo } from "../types/diphtheriaLab.types";

export interface YesNoFieldProps {
  label: string;
  value: YesNo;
  onChange: (value: YesNo) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  helperText?: string;
  row?: boolean;
}

export default function YesNoField({
  label,
  value,
  onChange,
  name,
  required = false,
  disabled = false,
  readOnly = false,
  error = false,
  helperText,
  row = true,
}: YesNoFieldProps) {
  return (
    <FormControl error={error} required={required} disabled={disabled}>
      <FormLabel id={name ? `${name}-label` : undefined}>{label}</FormLabel>

      <ToggleButtonGroup
        exclusive
        value={value}
        aria-label={label}
        aria-labelledby={name ? `${name}-label` : undefined}
        onChange={(_, nextValue: YesNo) => {
          if (!readOnly) onChange(nextValue);
        }}
        orientation={row ? "horizontal" : "vertical"}
        sx={{ mt: 0.5, alignSelf: "flex-start", gap: 0.5 }}
      >
        {YES_NO_OPTIONS.map((option) => (
          <ToggleButton
            key={option.value}
            value={option.value}
            disabled={disabled || readOnly}
            sx={{
              minWidth: 64,
              minHeight: 34,
              px: 1.5,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "8px !important",
              textTransform: "none",
              "&.Mui-selected": {
                color: "primary.main",
                borderColor: "primary.main",
                backgroundColor: "rgba(21, 101, 192, 0.08)",
              },
            }}
          >
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
