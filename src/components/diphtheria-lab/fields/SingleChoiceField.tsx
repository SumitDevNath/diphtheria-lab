import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
} from "@mui/material";

export interface SingleChoiceFieldProps<T extends string = string> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T | null;
  onChange: (value: T | null) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  helperText?: string;
  columns?: number;
}

export default function SingleChoiceField<T extends string = string>({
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
  columns = 2,
}: SingleChoiceFieldProps<T>) {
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
        role="radiogroup"
        aria-labelledby={name ? `${name}-label` : undefined}
        sx={{
          mt: 0.5,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: `repeat(${columns}, minmax(0, 1fr))`,
          },
          gap: 0.75,
        }}
      >
        {options.map((option) => {
          const checked = value === option.value;

          return (
            <FormControlLabel
              key={option.value}
              label={option.label}
              control={
                <Checkbox
                  checked={checked}
                  onChange={() => {
                    if (!disabled && !readOnly) {
                      onChange(checked ? null : option.value);
                    }
                  }}
                  disabled={disabled || readOnly}
                  name={name}
                  value={option.value}
                  slotProps={{
                    input: {
                      role: "radio",
                      "aria-checked": checked,
                    },
                  }}
                />
              }
              sx={{
                m: 0,
                px: 0.75,
                minHeight: 36,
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
