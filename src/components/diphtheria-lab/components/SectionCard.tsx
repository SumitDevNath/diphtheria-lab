import { Paper, type PaperProps } from "@mui/material";
import type { ReactNode } from "react";
import { designTokens } from "../../../theme/theme";

export interface SectionCardProps extends Omit<PaperProps, "children"> {
  children: ReactNode;
}

export default function SectionCard({
  children,
  sx,
  ...props
}: SectionCardProps) {
  return (
    <Paper
      component="section"
      variant="outlined"
      {...props}
      sx={{
        minWidth: 0,
        p: { xs: 2, md: 3 },
        borderColor: designTokens.sectionBorder,
        borderRadius: `${designTokens.sectionBorderRadius}px`,
        backgroundColor: "background.paper",
        ...sx,
      }}
    >
      {children}
    </Paper>
  );
}
