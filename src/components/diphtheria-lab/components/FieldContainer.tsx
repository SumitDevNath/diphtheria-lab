import { Box, FormHelperText, FormLabel } from "@mui/material";
import type { ReactNode } from "react";

export interface FieldContainerProps {
  label?: string;
  children: ReactNode;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  id?: string;
}

export default function FieldContainer({
  label,
  children,
  required = false,
  error = false,
  helperText,
  id,
}: FieldContainerProps) {
  return (
    <Box sx={{ minWidth: 0 }}>
      {label && (
        <FormLabel
          htmlFor={id}
          required={required}
          error={error}
          sx={{ display: "block", mb: 0.75 }}
        >
          {label}
        </FormLabel>
      )}

      {children}

      {helperText && (
        <FormHelperText error={error} sx={{ mt: 0.5 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
}
