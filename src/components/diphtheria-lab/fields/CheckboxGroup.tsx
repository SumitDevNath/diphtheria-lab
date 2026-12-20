import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
} from "@mui/material";

export interface CheckboxGroupProps<T extends string = string> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: readonly T[];
  onChange: (value: T[]) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  helperText?: string;
  direction?: "row" | "column";
  compact?: boolean;
}

export default function CheckboxGroup<T extends string = string>({
  label,
  options,
  value,
  onChange,
  name,
  required = false,
  disabled = false,
  readOnly = false,
  error = false,
  helperText,
  direction = "row",
  compact = false,
}: CheckboxGroupProps<T>) {
  function toggle(option: T) {
    if (disabled || readOnly) return;

    onChange(
      value.includes(option)
        ? value.filter((item) => item !== option)
        : [...value, option],
    );
  }

  return (
    <FormControl
      component="fieldset"
      required={required}
      error={error}
      disabled={disabled}
    >
      <FormLabel component="legend" id={name ? `${name}-label` : undefined}>
        {label}
      </FormLabel>

      <Box
        role="group"
        aria-labelledby={name ? `${name}-label` : undefined}
        sx={{
          mt: 0.5,
          display: "flex",
          flexDirection: direction,
          flexWrap: direction === "row" ? "wrap" : "nowrap",
          gap: compact ? 0.25 : 0.75,
        }}
      >
        {options.map((option) => {
          const checked = value.includes(option.value);

          return (
            <FormControlLabel
              key={option.value}
              label={option.label}
              control={
                <Checkbox
                  checked={checked}
                  onChange={() => toggle(option.value)}
                  disabled={disabled || readOnly}
                  name={name}
                  value={option.value}
                />
              }
              sx={{
                m: 0,
                mr: 0.5,
                px: compact ? 0.5 : 1,
                minHeight: compact ? 32 : 38,
                border: "1px solid",
                borderColor: checked ? "primary.main" : "divider",
                borderRadius: 1,
                backgroundColor: checked
                  ? "rgba(21, 101, 192, 0.06)"
                  : "transparent",
                "& .MuiFormControlLabel-label": { fontSize: 13 },
              }}
            />
          );
        })}
      </Box>

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
