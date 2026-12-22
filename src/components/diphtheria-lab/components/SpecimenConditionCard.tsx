import {
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";

import {
  CONDITION_QUESTIONS,
  RECEIPT_REQUIREMENTS,
} from "../constants/specimenConditionConstants";

import { SAMPLE_TYPES } from "../constants/specimenConstants";
import DateField from "../fields/DateField";
import YesNoUnknownField from "../fields/YesNoUnknownField";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import type { SpecimenRecord } from "../types/diphtheriaLab.types";
import {
  createSpecimenReceipt,
  receiptPath,
  validateSpecimenReceipt,
} from "../utils/specimenReceipt";

interface Props {
  record: SpecimenRecord;
  index: number;
}

export default function SpecimenConditionCard({ record, index }: Props) {
  const { errors, readOnly, updateReceipt, confirmReceipt } =
    useDiphtheriaLabForm();

  const receipt = record.receipt ?? createSpecimenReceipt(record.id);

  const rejected =
    record.status === "rejected" ||
    (receipt.confirmed && receipt.disposition === "rejected");

  const locked = readOnly || receipt.confirmed || rejected;

  const status = rejected
    ? "Rejected"
    : receipt.confirmed
      ? "Accepted"
      : "Pending Review";

  const statusColor = rejected
    ? "error"
    : receipt.confirmed
      ? "success"
      : "warning";

  const type =
    SAMPLE_TYPES.find(({ value }) => value === record.type)?.label ??
    "Specimen";

  const title =
    `${type.charAt(0).toUpperCase()}` +
    `${type.slice(1)} — Specimen #${index + 1}`;

  const path = (field: Parameters<typeof receiptPath>[1]) =>
    receiptPath(record.id, field);

  const error = (field: Parameters<typeof receiptPath>[1]) =>
    errors[path(field)];

  const valid =
    Object.keys(validateSpecimenReceipt(record, receipt)).length === 0;

  const dispositionName = path("disposition");

  return (
    <Paper
      variant="outlined"
      component="article"
      aria-labelledby={`${record.id}-receipt-title`}
      sx={{
        p: {
          xs: 2,
          sm: 2.5,
        },
        borderRadius: "16px",
        minWidth: 0,
        "& .MuiFormLabel-asterisk": {
          color: "error.main",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography
          id={`${record.id}-receipt-title`}
          component="h3"
          sx={{
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            overflowWrap: "anywhere",
            minWidth: 0,
          }}
        >
          {record.specimenId ? "Specimen ID" : "Record ID"}
          {": "}
          {record.specimenId || record.id}
        </Typography>

        <Chip
          label={`Status: ${status}`}
          color={statusColor}
          size="small"
          sx={{
            ml: {
              sm: "auto",
            },
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        />
      </Box>
      <Divider sx={{ my: 2 }} />

      <Box
        sx={{
          display: "grid",
          gap: 2,
          alignItems: "start",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: `
              minmax(0, 1fr)
              minmax(0, 1fr)
              minmax(0, 1.4fr)
              minmax(0, 1.5fr)
            `,
          },
        }}
      >
        <Box>
          <Typography variant="body2" color="text.secondary">
            Collection Date
          </Typography>

          <Typography>{record.dateCollected || "—"}</Typography>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary">
            Sent to Lab
          </Typography>

          <Typography>{record.dateSentToLab || "—"}</Typography>
        </Box>

        <DateField
          label="Received at Lab"
          name={path("dateReceived")}
          value={receipt.dateReceived}
          required
          readOnly={locked}
          minDate={record.dateSentToLab}
          onChange={(dateReceived) =>
            updateReceipt(record.id, {
              dateReceived,
            })
          }
          error={Boolean(error("dateReceived"))}
          helperText={error("dateReceived")}
        />

        <TextField
          label="Collected By"
          value={record.collectedBy ?? ""}
          size="small"
          fullWidth
          slotProps={{
            htmlInput: {
              readOnly: true,
            },
            inputLabel: {
              shrink: true,
            },
          }}
        />
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 2.5,
          mt: 3,
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 3fr) minmax(0, 2fr)",
          },
        }}
      >
        <Box
          sx={{
            minWidth: 0,
          }}
        >
          <Typography
            component="h4"
            sx={{
              mb: 1.5,

              fontWeight: 700,
            }}
          >
            Specimen Condition
            {Object.values(RECEIPT_REQUIREMENTS).some(
              ({ required }) => required,
            ) && (
              <Box
                component="span"
                sx={{
                  color: "error.main",
                }}
              >
                {" *"}
              </Box>
            )}
          </Typography>

          <Box
            sx={{
              bgcolor: "#F1F5FC",
              border: "1px solid",
              borderColor: "primary.main",
              borderRadius: "20px",
              p: 1.5,
              display: "grid",
              gap: 1.25,
            }}
          >
            {CONDITION_QUESTIONS.map(({ key, label }) => (
              <YesNoUnknownField
                key={key}
                name={path(key)}
                label={label}
                value={receipt[key]}
                required={RECEIPT_REQUIREMENTS[key].required}
                allowUnknown={RECEIPT_REQUIREMENTS[key].allowUnknown}
                readOnly={locked}
                helperText={error(key)}
                onChange={(value) =>
                  updateReceipt(record.id, {
                    [key]: value,
                  })
                }
              />
            ))}
          </Box>

          <TextField
            label="Observations / Notes"
            name={path("observations")}
            multiline
            minRows={3}
            fullWidth
            value={receipt.observations}
            required={receipt.disposition === "rejected"}
            onChange={(event) =>
              updateReceipt(record.id, {
                observations: event.target.value,
              })
            }
            error={Boolean(error("observations"))}
            helperText={error("observations")}
            slotProps={{
              htmlInput: {
                readOnly: locked,
              },
            }}
            sx={{
              mt: 2,
            }}
          />
        </Box>

        <FormControl
          component="fieldset"
          required
          disabled={locked}
          error={Boolean(error("disposition"))}
          sx={{
            minWidth: 0,
          }}
        >
          <FormLabel
            component="legend"
            id={`${dispositionName}-label`}
            sx={{
              color: "text.primary",
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            Final Disposition
          </FormLabel>

          <RadioGroup
            name={dispositionName}
            value={receipt.disposition ?? ""}
            aria-labelledby={`${dispositionName}-label`}
            aria-describedby={
              error("disposition") ? `${dispositionName}-error` : undefined
            }
            onChange={(_, value) => {
              if (value === "accepted" || value === "rejected") {
                updateReceipt(record.id, {
                  disposition: value,
                });
              }
            }}
            sx={{
              gap: 1.5,
            }}
          >
            {(["accepted", "rejected"] as const).map((value) => {
              const selected = receipt.disposition === value;
              const color = value === "accepted" ? "success" : "error";
              return (
                <FormControlLabel
                  key={value}
                  value={value}
                  control={<Radio color={color} />}
                  label={
                    value === "accepted" ? "Accept Specimen" : "Reject Specimen"
                  }
                  sx={{
                    m: 0,
                    p: 1.5,
                    minHeight: 72,
                    border: "1px solid",
                    borderRadius: "14px",
                    borderColor: selected ? `${color}.main` : "divider",
                    bgcolor: selected
                      ? value === "accepted"
                        ? "#EAF6EE"
                        : "#FDEEEE"
                      : "background.paper",

                    "& .MuiFormControlLabel-label": {
                      fontWeight: 500,
                    },
                  }}
                />
              );
            })}
          </RadioGroup>

          {error("disposition") && (
            <FormHelperText id={`${dispositionName}-error`}>
              {error("disposition")}
            </FormHelperText>
          )}

          <Button
            type="button"
            fullWidth
            variant="contained"
            disabled={locked || !valid}
            onClick={() => confirmReceipt(record.id)}
            sx={{
              mt: 1.5,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {receipt.confirmed ? "Receipt Confirmed" : "Confirm Receipt"}
          </Button>

          {!locked && !valid && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Complete the receipt date, required checks and disposition to
              confirm.
            </Typography>
          )}

          {rejected && !receipt.confirmed && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Previously rejected; no confirmed receipt assessment is available.
            </Typography>
          )}
        </FormControl>
      </Box>
    </Paper>
  );
}
