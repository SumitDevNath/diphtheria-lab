import { TextField, type TextFieldProps } from "@mui/material";

export interface TextInputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  helperText?: string;
  placeholder?: string;
  multiline?: boolean;
  minRows?: number;
  autoComplete?: string;
  fullWidth?: boolean;
  size?: TextFieldProps["size"];
}

export default function TextInputField({
  label,
  value,
  onChange,
  id,
  name,
  required = false,
  disabled = false,
  readOnly = false,
  error = false,
  helperText,
  placeholder,
  multiline = false,
  minRows,
  autoComplete,
  fullWidth = true,
  size = "small",
}: TextInputFieldProps) {
  return (
    <TextField
      id={id ?? name}
      name={name}
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      required={required}
      disabled={disabled}
      error={error}
      helperText={helperText}
      placeholder={placeholder}
      multiline={multiline}
      minRows={minRows}
      autoComplete={autoComplete}
      fullWidth={fullWidth}
      size={size}
      slotProps={{ htmlInput: { readOnly, "aria-label": label } }}
    />
  );
}
