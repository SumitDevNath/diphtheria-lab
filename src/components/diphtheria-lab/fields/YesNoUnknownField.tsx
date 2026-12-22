import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";

import CheckBoxOutlineBlank from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBox from "@mui/icons-material/CheckBox";
import { CONDITION_OPTIONS } from "../constants/specimenConditionConstants";
import type { ConditionAnswer } from "../types/diphtheriaLab.types";

interface Props {
  label: string;
  name: string;
  value: ConditionAnswer;
  onChange: (value: ConditionAnswer) => void;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  allowUnknown?: boolean;
  helperText?: string;
}

export default function YesNoUnknownField({
  label,
  name,
  value,
  onChange,
  required,
  disabled,
  readOnly,
  allowUnknown = true,
  helperText,
}: Props) {
  return (
    <FormControl
      component="fieldset"
      required={required}
      error={Boolean(helperText)}
      disabled={disabled || readOnly}
      sx={{
        minWidth: 0,
      }}
    >
      <FormLabel
        component="legend"
        id={`${name}-label`}
        sx={{
          fontWeight: 600,
          fontSize: 13,
          color: "text.primary",

          "& .MuiFormLabel-asterisk": {
            color: "error.main",
          },
        }}
      >
        {label}
      </FormLabel>

      <RadioGroup
        row
        name={name}
        value={value ?? ""}
        aria-labelledby={`${name}-label`}
        aria-describedby={helperText ? `${name}-error` : undefined}
        aria-required={required}
        onChange={(_, next) => {
          const option = CONDITION_OPTIONS.find(({ value }) => value === next);

          if (
            option &&
            !disabled &&
            !readOnly &&
            (allowUnknown || option.value !== "unknown")
          ) {
            onChange(option.value);
          }
        }}
        sx={{
          flexWrap: "wrap",
          gap: 0.5,
        }}
      >
        {CONDITION_OPTIONS.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            label={option.label}
            disabled={
              disabled ||
              readOnly ||
              (!allowUnknown && option.value === "unknown")
            }
            control={
              <Radio
                size="small"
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

      {helperText && (
        <FormHelperText id={`${name}-error`}>{helperText}</FormHelperText>
      )}
    </FormControl>
  );
}
