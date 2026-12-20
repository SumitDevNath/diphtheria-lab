import { Box } from "@mui/material";
import ScienceOutlined from "@mui/icons-material/ScienceOutlined";

import {
  LAB_RESULTS,
  SAMPLE_TYPES,
  TRANSPORT_MEDIA,
} from "../constants/specimenConstants";
import { SECTION_TITLES } from "../constants/sectionConstants";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import type { FieldPath } from "../types/diphtheriaLab.types";
import CheckboxGroup from "../fields/CheckboxGroup";
import DateField from "../fields/DateField";
import SingleChoiceField from "../fields/SingleChoiceField";
import TextInputField from "../fields/TextInputField";
import YesNoField from "../fields/YesNoField";
import SectionCard from "../components/SectionCard";
import SectionHeader from "../components/SectionHeader";
import FieldContainer from "../components/FieldContainer";

export default function SpecimenCollectionSection() {
  const { data, errors, readOnly, setField } = useDiphtheriaLabForm();

  const specimen = data.specimenCollection;
  const available = specimen.specimensCollected === "yes";
  const mediaOtherSelected = specimen.transportMedia.includes("other");
  const resultMinDate =
    specimen.dateSentToLab || specimen.dateCollected || undefined;

  const fieldError = (path: FieldPath) => errors[path];

  return (
    <SectionCard aria-labelledby="specimen-collection-title">
      <SectionHeader
        id="specimen-collection-title"
        title={SECTION_TITLES.specimenCollection}
        icon={<ScienceOutlined />}
      />

      <Box
        sx={{
          mt: 2.5,
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "1.1fr 1fr 1fr 1.15fr",
          },
          gap: { xs: 2, md: 2.25 },
          alignItems: "start",
        }}
      >
        <FieldContainer
          error={Boolean(fieldError("specimenCollection.specimensCollected"))}
          helperText={fieldError("specimenCollection.specimensCollected")}
        >
          <YesNoField
            label="Specimen/s collected?"
            name="specimenCollection.specimensCollected"
            value={specimen.specimensCollected}
            onChange={(value) =>
              setField("specimenCollection.specimensCollected", value)
            }
            disabled={readOnly}
            error={Boolean(fieldError("specimenCollection.specimensCollected"))}
          />
        </FieldContainer>

        <DateField
          label="Date specimen/s collected"
          name="specimenCollection.dateCollected"
          value={specimen.dateCollected}
          onChange={(value) =>
            setField("specimenCollection.dateCollected", value)
          }
          error={Boolean(fieldError("specimenCollection.dateCollected"))}
          helperText={fieldError("specimenCollection.dateCollected")}
          disabled={!available || readOnly}
        />

        <DateField
          label="Date specimen/s sent to Lab"
          name="specimenCollection.dateSentToLab"
          value={specimen.dateSentToLab}
          onChange={(value) =>
            setField("specimenCollection.dateSentToLab", value)
          }
          minDate={specimen.dateCollected || undefined}
          error={Boolean(fieldError("specimenCollection.dateSentToLab"))}
          helperText={fieldError("specimenCollection.dateSentToLab")}
          disabled={!available || readOnly}
        />

        <FieldContainer
          error={Boolean(fieldError("specimenCollection.coldChain"))}
          helperText={fieldError("specimenCollection.coldChain")}
        >
          <YesNoField
            label="Transported in cold chain (2°–8°C)?"
            name="specimenCollection.coldChain"
            value={specimen.coldChain}
            onChange={(value) =>
              setField("specimenCollection.coldChain", value)
            }
            disabled={!available || readOnly}
            error={Boolean(fieldError("specimenCollection.coldChain"))}
          />
        </FieldContainer>
      </Box>

      <Box
        sx={{
          mt: 2.25,
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "1fr 1fr",
          },
          gap: { xs: 2, md: 2.25 },
          alignItems: "start",
        }}
      >
        <CheckboxGroup
          label="Type of sample"
          name="specimenCollection.sampleTypes"
          options={SAMPLE_TYPES}
          value={specimen.sampleTypes}
          onChange={(value) =>
            setField("specimenCollection.sampleTypes", value)
          }
          disabled={!available || readOnly}
          error={Boolean(fieldError("specimenCollection.sampleTypes"))}
          helperText={fieldError("specimenCollection.sampleTypes")}
          compact
        />

        <Box sx={{ minWidth: 0 }}>
          <CheckboxGroup
            label="Use of transport media?"
            name="specimenCollection.transportMedia"
            options={TRANSPORT_MEDIA}
            value={specimen.transportMedia}
            onChange={(value) =>
              setField("specimenCollection.transportMedia", value)
            }
            disabled={!available || readOnly}
            error={Boolean(fieldError("specimenCollection.transportMedia"))}
            helperText={fieldError("specimenCollection.transportMedia")}
            compact
          />

          {available && mediaOtherSelected && (
            <Box sx={{ mt: 1, maxWidth: 460 }}>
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
      </Box>

      <Box
        sx={{
          mt: 2.25,
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "1fr 1fr",
          },
          gap: { xs: 2, md: 2.25 },
          alignItems: "start",
        }}
      >
        <SingleChoiceField
          label="Lab results for C. Diphtheria"
          name="specimenCollection.labResult"
          options={LAB_RESULTS}
          value={specimen.labResult}
          onChange={(value) => setField("specimenCollection.labResult", value)}
          disabled={!available || readOnly}
          error={Boolean(fieldError("specimenCollection.labResult"))}
          helperText={fieldError("specimenCollection.labResult")}
          columns={2}
        />

        <DateField
          label="Date of results"
          name="specimenCollection.resultDate"
          value={specimen.resultDate}
          onChange={(value) => setField("specimenCollection.resultDate", value)}
          minDate={resultMinDate}
          error={Boolean(fieldError("specimenCollection.resultDate"))}
          helperText={fieldError("specimenCollection.resultDate")}
          disabled={!available || readOnly}
        />
      </Box>
    </SectionCard>
  );
}
