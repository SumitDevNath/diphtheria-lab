import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

export interface SectionHeaderProps {
  title: string;
  icon: ReactNode;
  subtitle?: string;
  id?: string;
}

export default function SectionHeader({
  title,
  icon,
  subtitle,
  id,
}: SectionHeaderProps) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25 }}>
      <Box
        aria-hidden="true"
        sx={{
          display: "flex",
          flex: "0 0 auto",
          alignItems: "center",
          color: "primary.main",
          "& .MuiSvgIcon-root": { fontSize: 25 },
        }}
      >
        {icon}
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography id={id} component="h2" variant="h5">
          {title}
        </Typography>

        {subtitle && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
