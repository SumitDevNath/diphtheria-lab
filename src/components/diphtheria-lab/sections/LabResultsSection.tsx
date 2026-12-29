import { Box, Divider } from "@mui/material";
import BiotechOutlined from "@mui/icons-material/BiotechOutlined";

import { LAB_RESULTS } from "../constants/specimenConstants";
import { SECTION_TITLES } from "../constants/sectionConstants";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import DateField from "../fields/DateField";
import SingleChoiceField from "../fields/SingleChoiceField";
import SectionCard from "../components/SectionCard";
import SectionHeader from "../components/SectionHeader";

export default function LabResultsSection() {
  const { data, errors, readOnly, setField } = useDiphtheriaLabForm();
  const specimen = data.specimenCollection;

  if (specimen.specimensCollected !== "yes") return null;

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

  return (
    <SectionCard
      aria-labelledby="lab-results-title"
      sx={{
        borderColor: "#E5EEFF",
        borderRadius: "16px",
        p: { xs: 2, sm: 2.5 },
        color: "#0B1C30",
      }}
    >
      <SectionHeader
        id="lab-results-title"
        title={SECTION_TITLES.labResults}
        icon={<BiotechOutlined sx={{ color: "#0058BD" }} />}
      />
      <Divider sx={{ mt: 2, mb: 2.5, borderColor: "#C5C6CF" }} />

      <Box
        sx={{
          border: "1px solid #C5C6CF",
          borderRadius: "24px",
          p: { xs: 2, sm: 2.5 },
          minWidth: 0,
        }}
      >
        <Box
          sx={{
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
            error={Boolean(errors["specimenCollection.labResult"])}
            helperText={errors["specimenCollection.labResult"]}
            columns={2}
          />
        </Box>

        <Box sx={{ mt: 2, width: { xs: "100%", sm: 230 } }}>
          <DateField
            label="Date of results"
            name="specimenCollection.resultDate"
            value={specimen.resultDate}
            onChange={(value) =>
              setField("specimenCollection.resultDate", value)
            }
            minDate={resultMinDate}
            error={Boolean(errors["specimenCollection.resultDate"])}
            helperText={errors["specimenCollection.resultDate"]}
            disabled={readOnly}
          />
        </Box>
      </Box>
    </SectionCard>
  );
}
