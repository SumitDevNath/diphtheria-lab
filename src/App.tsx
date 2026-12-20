import { Box, Paper, Typography } from "@mui/material";

import ScienceOutlined from "@mui/icons-material/ScienceOutlined";
import ExitToAppOutlined from "@mui/icons-material/ExitToAppOutlined";
import EventRepeatOutlined from "@mui/icons-material/EventRepeatOutlined";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { designTokens } from "./theme/theme";

export default function App() {
  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        maxWidth: "1440px",
        mx: "auto",

        px: {
          xs: 1,
          sm: 2,
          md: 3,
        },

        py: {
          xs: 1,
          sm: 2,
        },

        display: "flex",
        flexDirection: "column",
        gap: 2,
        boxSizing: "border-box",
      }}
    >
      {/* Specimen Collection */}
      <Paper
        component="section"
        variant="outlined"
        sx={{
          p: {
            xs: 2,
            md: 3,
          },

          borderColor: designTokens.sectionBorder,
          borderRadius: `${designTokens.sectionBorderRadius}px`,
          backgroundColor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <ScienceOutlined
            sx={{
              color: "primary.main",
              fontSize: 26,
            }}
          />

          <Typography variant="h5" component="h2">
            Specimen Collection
          </Typography>
        </Box>

        {/* Temporary Phase 1 date picker setup check */}
        <Box
          sx={{
            mt: 2,
            width: "100%",
            maxWidth: 280,
          }}
        >
          <DatePicker
            label="Date specimen/s collected"
            format="DD-MM-YYYY"
            disableFuture
            defaultValue={null}
            slotProps={{
              textField: {
                size: "small",
                fullWidth: true,
              },
            }}
          />
        </Box>
      </Paper>

      {/* Discharge Details */}
      <Paper
        component="section"
        variant="outlined"
        sx={{
          p: {
            xs: 2,
            md: 3,
          },

          borderColor: designTokens.sectionBorder,
          borderRadius: `${designTokens.sectionBorderRadius}px`,
          backgroundColor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <ExitToAppOutlined
            sx={{
              color: "primary.main",
              fontSize: 26,
            }}
          />

          <Typography variant="h5" component="h2">
            Discharge Details
          </Typography>
        </Box>
      </Paper>

      {/* 30 Day Follow-Up */}
      <Paper
        component="section"
        variant="outlined"
        sx={{
          p: {
            xs: 2,
            md: 3,
          },

          borderColor: designTokens.sectionBorder,
          borderRadius: `${designTokens.sectionBorderRadius}px`,
          backgroundColor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <EventRepeatOutlined
            sx={{
              color: "primary.main",
              fontSize: 26,
            }}
          />

          <Typography variant="h5" component="h2">
            30 Day Follow-Up
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
