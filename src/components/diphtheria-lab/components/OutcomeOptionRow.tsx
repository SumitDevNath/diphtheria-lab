import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";
import CheckboxOption from "./CheckboxOption";

export interface OutcomeOptionRowProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
  children?: ReactNode;
  sx?: SxProps<Theme>;
}

export default function OutcomeOptionRow({
  label,
  checked,
  onChange,
  name,
  disabled = false,
  readOnly = false,
  children,
  sx,
}: OutcomeOptionRowProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "minmax(220px, 0.8fr) minmax(0, 1.2fr)",
        },
        gap: 1,
        alignItems: "center",
        py: 0.75,
        ...sx,
      }}
    >
      <CheckboxOption
        label={label}
        checked={checked}
        onChange={onChange}
        name={name}
        disabled={disabled}
        readOnly={readOnly}
      />

      {checked && <Box sx={{ minWidth: 0 }}>{children}</Box>}
    </Box>
  );
}
