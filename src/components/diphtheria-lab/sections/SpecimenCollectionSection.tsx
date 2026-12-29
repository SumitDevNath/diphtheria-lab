import {
  Box,
  Button,
  Chip,
  Divider,
  FormControlLabel,
  MenuItem,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import BloodtypeOutlined from "@mui/icons-material/BloodtypeOutlined";
import Add from "@mui/icons-material/Add";
import ScienceOutlined from "@mui/icons-material/ScienceOutlined";

import type {
  SpecimenRecord,
  SpecimenType,
} from "../types/diphtheriaLab.types";
import { SAMPLE_TYPES } from "../constants/specimenConstants";
import { SECTION_TITLES } from "../constants/sectionConstants";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import { isDateBefore, isFutureDate, isValidDate } from "../utils/dateUtils";
// import { isDispatched } from "../utils/specimenReceipt";
import DateField from "../fields/DateField";
import SectionCard from "../components/SectionCard";
import SectionHeader from "../components/SectionHeader";

export default function SpecimenCollectionSection() {
  const { data, errors, readOnly, setField } = useDiphtheriaLabForm();
  const specimen = data.specimenCollection;
  const recordError = errors["specimenCollection.records"];

  function updateRecord(id: string, changes: Partial<SpecimenRecord>) {
    setField(
      "specimenCollection.records",
      specimen.records.map((record) =>
        record.id === id ? { ...record, ...changes } : record,
      ),
    );
  }

  function addRecord() {
    setField("specimenCollection.records", [
      ...specimen.records,
      {
        id: crypto.randomUUID(),
        type: null,
        dateCollected: "",
        dateSentToLab: "",
        status: "draft",
      },
    ]);
  }

  useEffect(() => {
    if (specimen.specimensCollected !== "yes") {
      setField("specimenCollection.specimensCollected", "yes");
    }

    if (specimen.records.length === 0) {
      addRecord();
    }
  }, [specimen.specimensCollected, specimen.records.length, setField]);

  function canSelectType(type: SpecimenType, id: string) {
    return !specimen.records.some(
      (record) =>
        record.id !== id &&
        record.type === type &&
        record.status !== "rejected",
    );
  }

  return (
    <SectionCard
      aria-labelledby="specimen-collection-title"
      sx={{
        borderColor: "#E5EEFF",
        borderRadius: "16px",
        p: { xs: 2, sm: 2.5 },
        color: "#0B1C30",
      }}
    >
      <SectionHeader
        id="specimen-collection-title"
        title={SECTION_TITLES.specimenCollection}
        icon={<ScienceOutlined sx={{ color: "#0058BD" }} />}
      />

      <Divider sx={{ mt: 2, mb: 2.5, borderColor: "#C5C6CF" }} />

      <FormControlLabel
        control={<Switch checked disabled />}
        label="Is specimen available for this case?"
      />

      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Select a specimen type to record its collection and sent dates. A
          rejected specimen remains listed and its type can be collected again.
        </Typography>

        {recordError && (
          <Typography color="error" role="alert" sx={{ mb: 1 }}>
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
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
              }}
            >
              <BloodtypeOutlined sx={{ color: "#0058BD", fontSize: 20 }} />

              <Typography component="h3" sx={{ fontSize: 14, fontWeight: 700 }}>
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
                  label={record.receipt?.confirmed ? "Accepted" : "Sent to Lab"}
                  color="success"
                  size="small"
                />
              )}
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(3, minmax(0, 1fr))",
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
                    updateRecord(record.id, { type: option.value });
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
                  updateRecord(record.id, { dateCollected: value })
                }
                required
                disabled={readOnly || record.status !== "draft"}
              />

              <DateField
                label="Date Sent to Lab"
                value={record.dateSentToLab}
                onChange={(value) =>
                  updateRecord(record.id, { dateSentToLab: value })
                }
                minDate={record.dateCollected || undefined}
                required
                disabled={readOnly || record.status !== "draft"}
              />
            </Box>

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
                    isDateBefore(record.dateSentToLab, record.dateCollected)
                  }
                  onClick={() =>
                    updateRecord(record.id, { status: "collected" })
                  }
                >
                  Collected
                </Button>
              )}

              {record.status === "draft" && specimen.records.length > 1 && (
                <Button
                  size="small"
                  disabled={readOnly}
                  onClick={() =>
                    setField(
                      "specimenCollection.records",
                      specimen.records.filter((item) => item.id !== record.id),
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
          sx={{ textTransform: "none", fontWeight: 700 }}
        >
          Add Another Specimen
        </Button>
      </Box>
    </SectionCard>
  );
}
