import { createTheme } from "@mui/material/styles";

export const designTokens = {
  pageBackground: "#F7F9FC",
  sectionBackground: "#FFFFFF",
  primary: "#1565C0",
  primaryText: "#0F172A",
  secondaryText: "#64748B",
  sectionBorder: "#BFD4EE",
  fieldContainerBorder: "#CADCF1",
  inputBorder: "#B6C3D3",
  divider: "#E8EEF4",

  sectionBorderRadius: 16,
  fieldContainerBorderRadius: 12,
  inputBorderRadius: 8,
} as const;

export const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: designTokens.primary,
      contrastText: "#FFFFFF",
    },

    background: {
      default: designTokens.pageBackground,
      paper: designTokens.sectionBackground,
    },

    text: {
      primary: designTokens.primaryText,
      secondary: designTokens.secondaryText,
    },

    divider: designTokens.divider,

    error: {
      main: "#D32F2F",
    },
  },

  typography: {
    fontFamily: ["Inter", "Segoe UI", "Arial", "sans-serif"].join(","),

    fontSize: 14,

    h5: {
      fontSize: "20px",
      fontWeight: 600,
      lineHeight: 1.4,
    },

    h6: {
      fontSize: "16px",
      fontWeight: 600,
      lineHeight: 1.4,
    },

    subtitle1: {
      fontSize: "14px",
      fontWeight: 600,
    },

    subtitle2: {
      fontSize: "13px",
      fontWeight: 600,
    },

    body1: {
      fontSize: "14px",
    },

    body2: {
      fontSize: "13px",
    },

    caption: {
      fontSize: "12px",
    },

    button: {
      fontSize: "14px",
      fontWeight: 500,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: designTokens.inputBorderRadius,
  },

  spacing: 8,

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          minHeight: "100%",
        },

        body: {
          margin: 0,
          minWidth: 320,
          minHeight: "100vh",
          backgroundColor: designTokens.pageBackground,
        },

        "#root": {
          minHeight: "100vh",
          width: "100%",
        },
      },
    },

    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },

      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        size: "small",
        variant: "outlined",
        fullWidth: true,
      },
    },

    MuiFormControl: {
      defaultProps: {
        size: "small",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: designTokens.inputBorderRadius,
          backgroundColor: designTokens.sectionBackground,

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: designTokens.inputBorder,
          },

          "&:hover:not(.Mui-disabled):not(.Mui-error) .MuiOutlinedInput-notchedOutline":
            {
              borderColor: designTokens.primary,
            },

          "&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
            borderColor: designTokens.primary,
            borderWidth: 1.5,
          },
        },

        input: {
          fontSize: "14px",
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "14px",
        },
      },
    },

    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: designTokens.primaryText,
          fontSize: "14px",
          fontWeight: 500,
        },

        asterisk: {
          color: "#D32F2F",
        },
      },
    },

    MuiFormControlLabel: {
      styleOverrides: {
        label: {
          fontSize: "14px",
        },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontSize: "12px",
          marginLeft: 0,
          marginRight: 0,
          marginTop: 4,
        },
      },
    },

    MuiCheckbox: {
      defaultProps: {
        size: "small",
        color: "primary",
      },
    },

    MuiRadio: {
      defaultProps: {
        size: "small",
        color: "primary",
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: designTokens.inputBorderRadius,
          textTransform: "none",
          minHeight: 36,
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: designTokens.divider,
        },
      },
    },
  },
});

export default theme;
