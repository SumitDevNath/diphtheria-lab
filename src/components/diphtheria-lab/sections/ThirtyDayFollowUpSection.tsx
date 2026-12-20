import { Box, Divider } from "@mui/material";
import EventRepeatOutlined from "@mui/icons-material/EventRepeatOutlined";

import { FIELD_REQUIREMENTS } from "../constants/fieldRequirements";
import {
  FOLLOW_UP_OUTCOMES,
  FOLLOW_UP_SUBTITLE,
} from "../constants/followUpConstants";
import { SECTION_TITLES } from "../constants/sectionConstants";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import type {
  ClinicalSequela,
  FieldPath,
  FollowUpOutcome,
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

export default function ThirtyDayFollowUpSection() {
  const { data, errors, readOnly, caseContext, followUpApplicable, setField } =
    useDiphtheriaLabForm();

  const followUp = data.thirtyDayFollowUp;
  const sectionDisabled = readOnly || !followUpApplicable;
  const fieldError = (path: FieldPath) => errors[path];

  function toggleOutcome(outcome: FollowUpOutcome, checked: boolean) {
    const next = checked
      ? [...followUp.outcomes, outcome]
      : followUp.outcomes.filter((item) => item !== outcome);

    setField("thirtyDayFollowUp.outcomes", next);
  }

  function updateFollowedUpBy(field: PersonnelField, value: string) {
    switch (field) {
      case "name":
        setField("thirtyDayFollowUp.followedUpBy.name", value);
        break;
      case "designation":
        setField("thirtyDayFollowUp.followedUpBy.designation", value);
        break;
      case "signature":
        setField("thirtyDayFollowUp.followedUpBy.signature", value);
        break;
      case "date":
        setField("thirtyDayFollowUp.followedUpBy.date", value);
        break;
    }
  }

  function updateReportSender(field: PersonnelField, value: string) {
    switch (field) {
      case "name":
        setField("thirtyDayFollowUp.reportSentBy.name", value);
        break;
      case "designation":
        setField("thirtyDayFollowUp.reportSentBy.designation", value);
        break;
      case "signature":
        setField("thirtyDayFollowUp.reportSentBy.signature", value);
        break;
      case "date":
        setField("thirtyDayFollowUp.reportSentBy.date", value);
        break;
    }
  }

  return (
    <SectionCard aria-labelledby="thirty-day-follow-up-title">
      <SectionHeader
        id="thirty-day-follow-up-title"
        title={SECTION_TITLES.thirtyDayFollowUp}
        subtitle={FOLLOW_UP_SUBTITLE}
        icon={<EventRepeatOutlined />}
      />

      <Box sx={{ mt: 2.5, maxWidth: { xs: "100%", md: 420 } }}>
        <DateField
          label="Date of follow-up"
          name="thirtyDayFollowUp.followUpDate"
          value={followUp.followUpDate}
          onChange={(value) =>
            setField("thirtyDayFollowUp.followUpDate", value)
          }
          minDate={caseContext.initialInvestigationDate}
          error={Boolean(fieldError("thirtyDayFollowUp.followUpDate"))}
          helperText={fieldError("thirtyDayFollowUp.followUpDate")}
          disabled={sectionDisabled}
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
        {FOLLOW_UP_OUTCOMES.map((option, index) => {
          const checked = followUp.outcomes.includes(option.value);
          const key = option.value;

          return (
            <Box key={key}>
              {index > 0 && <Divider />}

              <OutcomeOptionRow
                label={option.label}
                name={`thirtyDayFollowUp.outcomes.${key}`}
                checked={checked}
                onChange={(next) => toggleOutcome(option.value, next)}
                disabled={sectionDisabled}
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
                      label="Date of death"
                      name="thirtyDayFollowUp.deathDate"
                      value={followUp.deathDate}
                      onChange={(value) =>
                        setField("thirtyDayFollowUp.deathDate", value)
                      }
                      error={Boolean(fieldError("thirtyDayFollowUp.deathDate"))}
                      helperText={fieldError("thirtyDayFollowUp.deathDate")}
                      disabled={sectionDisabled}
                    />

                    <TextInputField
                      label="Cause of death"
                      name="thirtyDayFollowUp.causeOfDeath"
                      value={followUp.causeOfDeath}
                      onChange={(value) =>
                        setField("thirtyDayFollowUp.causeOfDeath", value)
                      }
                      error={Boolean(
                        fieldError("thirtyDayFollowUp.causeOfDeath"),
                      )}
                      helperText={fieldError("thirtyDayFollowUp.causeOfDeath")}
                      disabled={sectionDisabled}
                    />
                  </Box>
                )}

                {key === "sequelae" && (
                  <ClinicalSequelaeFields
                    label="Clinical sequela"
                    name="thirtyDayFollowUp.sequelae.selected"
                    value={followUp.sequelae}
                    onSelectionChange={(selected: ClinicalSequela[]) =>
                      setField("thirtyDayFollowUp.sequelae.selected", selected)
                    }
                    onOtherChange={(value) =>
                      setField("thirtyDayFollowUp.sequelae.other", value)
                    }
                    disabled={sectionDisabled}
                    error={fieldError("thirtyDayFollowUp.sequelae.selected")}
                    otherError={fieldError("thirtyDayFollowUp.sequelae.other")}
                    required={
                      FIELD_REQUIREMENTS["thirtyDayFollowUp.sequelae.other"]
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
          label="Case Followed-up by"
          fieldPrefix="thirtyDayFollowUp.followedUpBy"
          value={followUp.followedUpBy}
          onChange={updateFollowedUpBy}
          errors={errors}
          disabled={sectionDisabled}
        />
      </Box>

      <Box sx={{ mt: 1.5 }}>
        <PersonnelInformationRow
          label="Report sent by"
          fieldPrefix="thirtyDayFollowUp.reportSentBy"
          value={followUp.reportSentBy}
          onChange={updateReportSender}
          errors={errors}
          disabled={sectionDisabled}
        />
      </Box>
    </SectionCard>
  );
}
