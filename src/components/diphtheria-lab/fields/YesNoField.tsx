import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Radio,
  RadioGroup,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import CheckBox from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlank from "@mui/icons-material/CheckBoxOutlineBlank";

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
  appearance?: "buttons" | "checkbox";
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
  appearance = "buttons",
}: YesNoFieldProps) {
  const locked = disabled || readOnly;

  const labelId = name ? `${name}-label` : undefined;

  const helperId = name && helperText ? `${name}-helper` : undefined;

  return (
    <FormControl
      component="fieldset"
      error={error}
      required={required}
      disabled={locked}
      sx={{
        minWidth: 0,
      }}
    >
      <FormLabel
        component="legend"
        id={labelId}
        sx={
          appearance === "checkbox"
            ? {
                fontWeight: 600,
                fontSize: 13,
                color: error ? "error.main" : "text.primary",
                "& .MuiFormLabel-asterisk": {
                  color: "error.main",
                },
              }
            : undefined
        }
      >
        {label}
      </FormLabel>
      {appearance === "checkbox" ? (
        <RadioGroup
          row={row}
          name={name}
          value={value ?? ""}
          aria-label={labelId ? undefined : label}
          aria-labelledby={labelId}
          aria-describedby={helperId}
          aria-required={required}
          onChange={(_, nextValue) => {
            if (!locked && (nextValue === "yes" || nextValue === "no")) {
              onChange(nextValue);
            }
          }}
          sx={{
            mt: 0.5,
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          {YES_NO_OPTIONS.map((option) => (
            <FormControlLabel
              key={option.value}
              value={option.value}
              label={option.label}
              control={
                <Radio
                  size="small"
                  disabled={locked}
                  icon={<CheckBoxOutlineBlank fontSize="small" />}
                  checkedIcon={<CheckBox fontSize="small" />}
                  sx={{
                    p: 0.5,
                  }}
                />
              }
              sx={{
                m: 0,
                "& .MuiFormControlLabel-label": {
                  fontSize: 13,
                },
              }}
            />
          ))}
        </RadioGroup>
      ) : (
        <ToggleButtonGroup
          exclusive
          disabled={locked}
          value={value}
          aria-label={label}
          aria-labelledby={labelId}
          aria-describedby={helperId}
          onChange={(_, nextValue: YesNo) => {
            if (!locked) {
              onChange(nextValue);
            }
          }}
          orientation={row ? "horizontal" : "vertical"}
          sx={{
            mt: 0.5,
            alignSelf: "flex-start",
            gap: 0.5,
          }}
        >
          {YES_NO_OPTIONS.map((option) => (
            <ToggleButton
              key={option.value}
              value={option.value}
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
      )}

      {helperText && (
        <FormHelperText id={helperId}>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
}
