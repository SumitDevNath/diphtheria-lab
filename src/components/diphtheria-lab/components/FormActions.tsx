import { Box, Button, CircularProgress } from "@mui/material";

export interface FormActionsProps {
  submitting?: boolean;
  disabled?: boolean;
  submitLabel?: string;
}

export default function FormActions({
  submitting = false,
  disabled = false,
  submitLabel = "Submit",
}: FormActionsProps) {
  return (
    <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2.5 }}>
      <Button
        type="submit"
        variant="contained"
        disabled={disabled || submitting}
        startIcon={
          submitting ? (
            <CircularProgress color="inherit" size={16} />
          ) : undefined
        }
      >
        {submitting ? "Submitting…" : submitLabel}
      </Button>
    </Box>
  );
}
