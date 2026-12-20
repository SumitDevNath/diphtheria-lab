import { Box, Divider, Typography } from "@mui/material";
import ExitToAppOutlined from "@mui/icons-material/ExitToAppOutlined";

import { DISCHARGE_OUTCOMES } from "../constants/dischargeConstants";
import { FIELD_REQUIREMENTS } from "../constants/fieldRequirements";
import { SECTION_TITLES } from "../constants/sectionConstants";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import type {
  ClinicalSequela,
  DischargeOutcome,
  FieldPath,
  PersonnelInformation,
} from "../types/diphtheriaLab.types";
import ClinicalSequelaeFields from "../components/ClinicalSequelaeFields";
import OutcomeOptionRow from "../components/OutcomeOptionRow";
import PersonnelInformationRow from "../components/PersonnelInformationRow";
import SectionCard from "../components/SectionCard";
import SectionHeader from "../components/SectionHeader";
import DateField from "../fields/DateField";
import TextInputField from "../fields/TextInputField";

type PersonnelField = keyof PersonnelInformation;

export default function DischargeDetailsSection() {
  const { data, errors, readOnly, setField } = useDiphtheriaLabForm();
  const discharge = data.dischargeDetails;
  const fieldError = (path: FieldPath) => errors[path];

  function toggleOutcome(outcome: DischargeOutcome, checked: boolean) {
    const next = checked
      ? [...discharge.outcomes, outcome]
      : discharge.outcomes.filter((item) => item !== outcome);

    setField("dischargeDetails.outcomes", next);
  }

  function updateInvestigator(field: PersonnelField, value: string) {
    switch (field) {
      case "name":
        setField("dischargeDetails.investigatedBy.name", value);
        break;
      case "designation":
        setField("dischargeDetails.investigatedBy.designation", value);
        break;
      case "signature":
        setField("dischargeDetails.investigatedBy.signature", value);
        break;
      case "date":
        setField("dischargeDetails.investigatedBy.date", value);
        break;
    }
  }

  function updateReportSender(field: PersonnelField, value: string) {
    switch (field) {
      case "name":
        setField("dischargeDetails.reportSentBy.name", value);
        break;
      case "designation":
        setField("dischargeDetails.reportSentBy.designation", value);
        break;
      case "signature":
        setField("dischargeDetails.reportSentBy.signature", value);
        break;
      case "date":
        setField("dischargeDetails.reportSentBy.date", value);
        break;
    }
  }

  return (
    <SectionCard aria-labelledby="discharge-details-title">
      <SectionHeader
        id="discharge-details-title"
        title={SECTION_TITLES.dischargeDetails}
        icon={<ExitToAppOutlined />}
      />

      <Box sx={{ mt: 2.5, maxWidth: { xs: "100%", md: 420 } }}>
        <DateField
          label="Date of Discharge"
          name="dischargeDetails.dischargeDate"
          value={discharge.dischargeDate}
          onChange={(value) =>
            setField("dischargeDetails.dischargeDate", value)
          }
          error={Boolean(fieldError("dischargeDetails.dischargeDate"))}
          helperText={fieldError("dischargeDetails.dischargeDate")}
          disabled={readOnly}
        />
      </Box>

      <Box
        sx={{
          mt: 2.25,
          p: { xs: 1.25, sm: 1.75 },
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 1.5,
        }}
      >
        <Typography
          component="h3"
          variant="subtitle2"
          sx={{ mb: 0.75, textDecoration: "underline" }}
        >
          Outcome at discharge
        </Typography>

        {DISCHARGE_OUTCOMES.map((option, index) => {
          const checked = discharge.outcomes.includes(option.value);
          const key = option.value;

          return (
            <Box key={key}>
              {index > 0 && <Divider />}

              <OutcomeOptionRow
                label={option.label}
                name={`dischargeDetails.outcomes.${key}`}
                checked={checked}
                onChange={(next) => toggleOutcome(option.value, next)}
                disabled={readOnly}
              >
                {key === "death" && (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "minmax(0, 1fr)",
                        sm: "1fr 1fr",
                      },
                      gap: 1.25,
                    }}
                  >
                    <DateField
                      label="Death date"
                      name="dischargeDetails.deathDate"
                      value={discharge.deathDate}
                      onChange={(value) =>
                        setField("dischargeDetails.deathDate", value)
                      }
                      error={Boolean(fieldError("dischargeDetails.deathDate"))}
                      helperText={fieldError("dischargeDetails.deathDate")}
                      disabled={readOnly}
                    />

                    <TextInputField
                      label="Cause"
                      name="dischargeDetails.causeOfDeath"
                      value={discharge.causeOfDeath}
                      onChange={(value) =>
                        setField("dischargeDetails.causeOfDeath", value)
                      }
                      error={Boolean(
                        fieldError("dischargeDetails.causeOfDeath"),
                      )}
                      helperText={fieldError("dischargeDetails.causeOfDeath")}
                      disabled={readOnly}
                    />
                  </Box>
                )}

                {key === "referred" && (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "minmax(0, 1fr)",
                        sm: "1fr 1fr",
                      },
                      gap: 1.25,
                    }}
                  >
                    <TextInputField
                      label="Referred to"
                      name="dischargeDetails.referredTo"
                      value={discharge.referredTo}
                      onChange={(value) =>
                        setField("dischargeDetails.referredTo", value)
                      }
                      error={Boolean(fieldError("dischargeDetails.referredTo"))}
                      helperText={fieldError("dischargeDetails.referredTo")}
                      disabled={readOnly}
                    />

                    <DateField
                      label="Referral date"
                      name="dischargeDetails.referralDate"
                      value={discharge.referralDate}
                      onChange={(value) =>
                        setField("dischargeDetails.referralDate", value)
                      }
                      error={Boolean(
                        fieldError("dischargeDetails.referralDate"),
                      )}
                      helperText={fieldError("dischargeDetails.referralDate")}
                      disabled={readOnly}
                    />
                  </Box>
                )}

                {key === "sequelae" && (
                  <ClinicalSequelaeFields
                    name="dischargeDetails.sequelae.selected"
                    value={discharge.sequelae}
                    onSelectionChange={(selected: ClinicalSequela[]) =>
                      setField("dischargeDetails.sequelae.selected", selected)
                    }
                    onOtherChange={(value) =>
                      setField("dischargeDetails.sequelae.other", value)
                    }
                    disabled={readOnly}
                    error={fieldError("dischargeDetails.sequelae.selected")}
                    otherError={fieldError("dischargeDetails.sequelae.other")}
                    required={
                      FIELD_REQUIREMENTS["dischargeDetails.sequelae.other"]
                    }
                  />
                )}
              </OutcomeOptionRow>
            </Box>
          );
        })}
      </Box>

      <Box sx={{ mt: 2 }}>
        <PersonnelInformationRow
          label="Case Investigated by"
          fieldPrefix="dischargeDetails.investigatedBy"
          value={discharge.investigatedBy}
          onChange={updateInvestigator}
          errors={errors}
          disabled={readOnly}
        />
      </Box>

      <Box sx={{ mt: 1.5 }}>
        <PersonnelInformationRow
          label="Report sent by"
          fieldPrefix="dischargeDetails.reportSentBy"
          value={discharge.reportSentBy}
          onChange={updateReportSender}
          errors={errors}
          disabled={readOnly}
        />
      </Box>
    </SectionCard>
  );
}
