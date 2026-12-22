import {
  Box,
  Divider,
  Typography,
  FormControlLabel,
  Switch,
  MenuItem,
  TextField,
  Button,
  Chip,
} from "@mui/material";

import BloodtypeOutlined from "@mui/icons-material/BloodtypeOutlined";

import Add from "@mui/icons-material/Add";

import ScienceOutlined from "@mui/icons-material/ScienceOutlined";

import {
  LAB_RESULTS,
  SAMPLE_TYPES,
  TRANSPORT_MEDIA,
} from "../constants/specimenConstants";

import { SECTION_TITLES } from "../constants/sectionConstants";

import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";

import type {
  FieldPath,
  SpecimenRecord,
  SpecimenType,
} from "../types/diphtheriaLab.types";

import { isDateBefore, isFutureDate, isValidDate } from "../utils/dateUtils";

import { isDispatched } from "../utils/specimenReceipt";

import CheckboxGroup from "../fields/CheckboxGroup";
import DateField from "../fields/DateField";
import SingleChoiceField from "../fields/SingleChoiceField";
import TextInputField from "../fields/TextInputField";
import YesNoField from "../fields/YesNoField";

import SectionCard from "../components/SectionCard";
import SectionHeader from "../components/SectionHeader";

export default function SpecimenCollectionSection() {
  const { data, errors, readOnly, setField } = useDiphtheriaLabForm();

  const specimen = data.specimenCollection;

  const mediaOtherSelected = specimen.transportMedia.includes("other");

  const resultMinDate = specimen.records
    .map((record) => record.dateSentToLab || record.dateCollected)
    .filter(Boolean)
    .sort((a, b) =>
      a
        .split("-")
        .reverse()
        .join("")
        .localeCompare(b.split("-").reverse().join("")),
    )
    .at(-1);

  const available = specimen.specimensCollected === "yes";

  const recordError = errors["specimenCollection.records"];

  // ==================================================
  // UPDATE RECORD
  // ==================================================

  function updateRecord(id: string, changes: Partial<SpecimenRecord>) {
    setField(
      "specimenCollection.records",

      specimen.records.map((record) =>
        record.id === id
          ? {
              ...record,
              ...changes,
            }
          : record,
      ),
    );
  }

  // ==================================================
  // ADD RECORD
  // ==================================================

  function addRecord() {
    setField(
      "specimenCollection.records",

      [
        ...specimen.records,

        {
          id: crypto.randomUUID(),

          type: null,

          dateCollected: "",

          dateSentToLab: "",

          status: "draft",
        },
      ],
    );
  }

  // ==================================================
  // SPECIMEN TYPE AVAILABILITY
  // ==================================================

  function canSelectType(type: SpecimenType, id: string) {
    return !specimen.records.some(
      (record) =>
        record.id !== id &&
        record.type === type &&
        record.status !== "rejected",
    );
  }

  const fieldError = (path: FieldPath) => errors[path];

  return (
    <SectionCard
      aria-labelledby="specimen-collection-title"
      sx={{
        borderColor: "#E5EEFF",

        borderRadius: "16px",

        p: {
          xs: 2,
          sm: 2.5,
        },

        color: "#0B1C30",
      }}
    >
      <SectionHeader
        id="specimen-collection-title"
        title={SECTION_TITLES.specimenCollection}
        icon={
          <ScienceOutlined
            sx={{
              color: "#0058BD",
            }}
          />
        }
      />

      <Divider
        sx={{
          mt: 2,

          mb: 2.5,

          borderColor: "#C5C6CF",
        }}
      />

      {/* Specimen Availability */}

      <FormControlLabel
        control={
          <Switch
            checked={available}
            disabled={readOnly || specimen.records.some(isDispatched)}
            onChange={(_, checked) => {
              setField(
                "specimenCollection.specimensCollected",

                checked ? "yes" : "no",
              );

              if (checked && specimen.records.length === 0) {
                addRecord();
              }
            }}
          />
        }
        label="Is specimen available for this case?"
      />

      {/* Specimen Collection Records */}

      {available && (
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="body2"
            sx={{
              mb: 2,
            }}
          >
            Select a specimen type to record its collection and sent dates. A
            rejected specimen remains listed and its type can be collected
            again.
          </Typography>

          {recordError && (
            <Typography
              color="error"
              role="alert"
              sx={{
                mb: 1,
              }}
            >
              {recordError}
            </Typography>
          )}

          {specimen.records.map((record, index) => (
            <Box
              key={record.id}
              sx={{
                border: "1px solid #C5C6CF",

                borderRadius: "24px",

                p: 2,

                mb: 2,
              }}
            >
              {/* Record Header */}

              <Box
                sx={{
                  display: "flex",

                  alignItems: "center",

                  flexWrap: "wrap",

                  gap: 1,

                  mb: 2,
                }}
              >
                <BloodtypeOutlined
                  sx={{
                    color: "#0058BD",

                    fontSize: 20,
                  }}
                />

                <Typography
                  component="h3"
                  sx={{
                    fontSize: 14,

                    fontWeight: 700,
                  }}
                >
                  Specimen #{index + 1}
                  {record.type
                    ? ` — ${
                        SAMPLE_TYPES.find((item) => item.value === record.type)
                          ?.label ?? ""
                      }`
                    : ""}
                </Typography>

                {record.status === "rejected" && (
                  <Chip label="Rejected" color="error" size="small" />
                )}

                {record.status === "collected" && (
                  <Chip
                    label={
                      record.receipt?.confirmed ? "Accepted" : "Sent to Lab"
                    }
                    color="success"
                    size="small"
                  />
                )}
              </Box>

              {/* Specimen Inputs */}

              <Box
                sx={{
                  display: "grid",

                  gridTemplateColumns: {
                    xs: "1fr",

                    md: `
                            repeat(3, minmax(0, 1fr))
                          `,
                  },

                  gap: 2,
                }}
              >
                <TextField
                  select
                  label="Specimen Type"
                  value={record.type ?? ""}
                  required
                  fullWidth
                  size="small"
                  disabled={readOnly || record.status !== "draft"}
                  onChange={(event) => {
                    const option = SAMPLE_TYPES.find(
                      (item) => item.value === event.target.value,
                    );

                    if (option && canSelectType(option.value, record.id)) {
                      updateRecord(
                        record.id,

                        {
                          type: option.value,
                        },
                      );
                    }
                  }}
                >
                  {SAMPLE_TYPES.map((option) => (
                    <MenuItem
                      key={option.value}
                      value={option.value}
                      disabled={!canSelectType(option.value, record.id)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>

                <DateField
                  label="Date Collected"
                  value={record.dateCollected}
                  onChange={(value) =>
                    updateRecord(record.id, {
                      dateCollected: value,
                    })
                  }
                  required
                  disabled={readOnly || record.status !== "draft"}
                />

                <DateField
                  label="Date Sent to Lab"
                  value={record.dateSentToLab}
                  onChange={(value) =>
                    updateRecord(record.id, {
                      dateSentToLab: value,
                    })
                  }
                  minDate={record.dateCollected || undefined}
                  required
                  disabled={readOnly || record.status !== "draft"}
                />
              </Box>

              {/* Collection Actions */}

              <Box
                sx={{
                  display: "flex",

                  justifyContent: "flex-end",

                  gap: 1,

                  mt: 2,

                  flexWrap: "wrap",
                }}
              >
                {record.status === "draft" && (
                  <Button
                    size="small"
                    variant="contained"
                    disabled={
                      readOnly ||
                      !record.type ||
                      !record.dateCollected ||
                      !record.dateSentToLab ||
                      !isValidDate(record.dateCollected) ||
                      !isValidDate(record.dateSentToLab) ||
                      isFutureDate(record.dateCollected) ||
                      isFutureDate(record.dateSentToLab) ||
                      isDateBefore(
                        record.dateSentToLab,

                        record.dateCollected,
                      )
                    }
                    onClick={() =>
                      updateRecord(record.id, {
                        status: "collected",
                      })
                    }
                  >
                    Collected
                  </Button>
                )}

                {record.status === "draft" && (
                  <Button
                    size="small"
                    disabled={readOnly}
                    onClick={() =>
                      setField(
                        "specimenCollection.records",

                        specimen.records.filter(
                          (item) => item.id !== record.id,
                        ),
                      )
                    }
                  >
                    Remove
                  </Button>
                )}
              </Box>
            </Box>
          ))}

          <Button
            name="specimenCollection.records"
            variant="outlined"
            startIcon={<Add />}
            fullWidth
            disabled={
              readOnly ||
              specimen.records.some(
                (record) => record.status === "draft" && !record.type,
              ) ||
              SAMPLE_TYPES.every((type) => !canSelectType(type.value, ""))
            }
            onClick={addRecord}
            sx={{
              textTransform: "none",

              fontWeight: 700,
            }}
          >
            Add Another Specimen
          </Button>
        </Box>
      )}

      {/* ========================================= */}
      {/* TRANSPORT MEDIA AND LAB RESULTS           */}
      {/* ========================================= */}

      {available && (
        <Box
          sx={{
            mt: 2,

            border: "1px solid #C5C6CF",

            borderRadius: "24px",

            p: {
              xs: 2,
              sm: 2,
            },

            minWidth: 0,

            "& .MuiFormLabel-root": {
              fontSize: 14,

              fontWeight: 700,

              color: "#0B1C30",
            },

            "& .MuiFormLabel-root.Mui-error": {
              color: "error.main",
            },

            "& .MuiFormControlLabel-root": {
              border: 0,

              backgroundColor: "transparent",

              px: 0,

              mr: 1.5,
            },

            "& .MuiFormControlLabel-label": {
              fontSize: 14,
            },
          }}
        >
          <Box
            sx={{
              display: "flex",

              alignItems: "center",

              flexWrap: "wrap",

              gap: 1.5,
            }}
          >
            <CheckboxGroup
              label="Use of transport media?"
              name="specimenCollection.transportMedia"
              options={TRANSPORT_MEDIA}
              value={specimen.transportMedia}
              onChange={(value) =>
                setField("specimenCollection.transportMedia", value)
              }
              disabled={readOnly}
              error={Boolean(fieldError("specimenCollection.transportMedia"))}
              helperText={fieldError("specimenCollection.transportMedia")}
              compact
            />

            {mediaOtherSelected && (
              <Box
                sx={{
                  width: {
                    xs: "100%",
                    sm: 210,
                  },

                  mt: {
                    sm: 2,
                  },
                }}
              >
                <TextInputField
                  label="Other transport media, specify"
                  name="specimenCollection.otherTransportMedia"
                  value={specimen.otherTransportMedia}
                  onChange={(value) =>
                    setField("specimenCollection.otherTransportMedia", value)
                  }
                  required
                  disabled={readOnly}
                  error={Boolean(
                    fieldError("specimenCollection.otherTransportMedia"),
                  )}
                  helperText={fieldError(
                    "specimenCollection.otherTransportMedia",
                  )}
                />
              </Box>
            )}
          </Box>

          <Box sx={{ mt: 2 }}>
            <YesNoField
              label="Transported in cold chain (2°–8°C)?"
              name="specimenCollection.coldChain"
              value={specimen.coldChain}
              onChange={(value) =>
                setField("specimenCollection.coldChain", value)
              }
              disabled={readOnly}
              error={Boolean(fieldError("specimenCollection.coldChain"))}
              helperText={fieldError("specimenCollection.coldChain")}
            />
          </Box>

          <Box
            sx={{
              mt: 2,

              "& [role='radiogroup']": {
                display: "flex",

                flexWrap: "wrap",

                columnGap: 1,
              },
            }}
          >
            <SingleChoiceField
              label="Lab results for C. Diphtheria"
              name="specimenCollection.labResult"
              options={LAB_RESULTS}
              value={specimen.labResult}
              onChange={(value) =>
                setField("specimenCollection.labResult", value)
              }
              disabled={readOnly}
              error={Boolean(fieldError("specimenCollection.labResult"))}
              helperText={fieldError("specimenCollection.labResult")}
              columns={2}
            />
          </Box>

          <Box
            sx={{
              mt: 2,

              width: {
                xs: "100%",

                sm: 230,
              },
            }}
          >
            <DateField
              label="Date of results"
              name="specimenCollection.resultDate"
              value={specimen.resultDate}
              onChange={(value) =>
                setField("specimenCollection.resultDate", value)
              }
              minDate={resultMinDate}
              error={Boolean(fieldError("specimenCollection.resultDate"))}
              helperText={fieldError("specimenCollection.resultDate")}
              disabled={readOnly}
            />
          </Box>
        </Box>
      )}
    </SectionCard>
  );
}
