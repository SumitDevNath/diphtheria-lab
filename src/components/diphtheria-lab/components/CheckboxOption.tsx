import { Checkbox, FormControlLabel } from "@mui/material";

export interface CheckboxOptionProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
  compact?: boolean;
}

export default function CheckboxOption({
  label,
  checked,
  onChange,
  name,
  disabled = false,
  readOnly = false,
  compact = false,
}: CheckboxOptionProps) {
  return (
    <FormControlLabel
      label={label}
      control={
        <Checkbox
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          name={name}
          disabled={disabled || readOnly}
          size="small"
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
        backgroundColor: checked ? "rgba(21, 101, 192, 0.06)" : "transparent",
        "& .MuiFormControlLabel-label": { fontSize: 13 },
      }}
    />
  );
}
