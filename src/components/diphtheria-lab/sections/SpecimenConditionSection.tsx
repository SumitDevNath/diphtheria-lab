import { Box, Divider, Typography } from "@mui/material";
import FactCheckOutlined from "@mui/icons-material/FactCheckOutlined";
import SectionCard from "../components/SectionCard";
import SectionHeader from "../components/SectionHeader";
import SpecimenConditionCard from "../components/SpecimenConditionCard";
import { SECTION_TITLES } from "../constants/sectionConstants";
import { useDiphtheriaLabForm } from "../hooks/useDiphtheriaLabForm";
import { isDispatched } from "../utils/specimenReceipt";

export default function SpecimenConditionSection() {
  const { data } = useDiphtheriaLabForm();
  const records = data.specimenCollection.records;
  return (
    <SectionCard aria-labelledby="specimen-condition-title">
      <SectionHeader
        id="specimen-condition-title"
        title={SECTION_TITLES.specimenCondition}
        icon={<FactCheckOutlined />}
      />

      <Divider
        sx={{
          my: 2,
        }}
      />

      <Box
        sx={{
          display: "grid",
          gap: 2,
        }}
      >
        {records.map(
          (record, index) =>
            isDispatched(record) && (
              <SpecimenConditionCard
                key={record.id}
                record={record}
                index={index}
              />
            ),
        )}

        {!records.some(isDispatched) && (
          <Typography variant="body2" color="text.secondary">
            No specimens dispatched to the laboratory.
          </Typography>
        )}
      </Box>
    </SectionCard>
  );
}
