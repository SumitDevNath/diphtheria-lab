import { useState, type FormEvent } from "react";
import { Alert, Box } from "@mui/material";

import { DiphtheriaLabFormProvider } from "../components/diphtheria-lab/context/DiphtheriaLabFormContext";
import FormActions from "../components/diphtheria-lab/components/FormActions";
import SpecimenCollectionSection from "../components/diphtheria-lab/sections/SpecimenCollectionSection";
import SpecimenConditionSection from "../components/diphtheria-lab/sections/SpecimenConditionSection";
import LabResultsSection from "../components/diphtheria-lab/sections/LabResultsSection";
import DischargeDetailsSection from "../components/diphtheria-lab/sections/DischargeDetailsSection";
import ThirtyDayFollowUpSection from "../components/diphtheria-lab/sections/ThirtyDayFollowUpSection";
import { useDiphtheriaLabForm } from "../components/diphtheria-lab/hooks/useDiphtheriaLabForm";
import { createDiphtheriaLabPayload } from "../components/diphtheria-lab/utils/payloadUtils";
import { scrollToFirstError } from "../components/diphtheria-lab/utils/scrollToError";
import { validateDiphtheriaLabForm } from "../components/diphtheria-lab/utils/validation";
import type {
  CaseContext,
  DiphtheriaLabFormData,
} from "../components/diphtheria-lab/types/diphtheriaLab.types";
import type { DiphtheriaLabPayload } from "../components/diphtheria-lab/utils/payloadUtils";

export interface DiphtheriaLabDemoPageProps {
  initialData?: DiphtheriaLabFormData;
  caseContext?: CaseContext;
  readOnly?: boolean;
  onSubmit?: (payload: DiphtheriaLabPayload) => void | Promise<void>;
}

type SubmitStatus =
  | "idle"
  | "invalid"
  | "submitting"
  | "ready"
  | "complete"
  | "failed";

interface FormContentsProps {
  onSubmit?: (payload: DiphtheriaLabPayload) => void | Promise<void>;
}

function FormContents({ onSubmit }: FormContentsProps) {
  const { data, errors, caseContext, readOnly, setErrors } =
    useDiphtheriaLabForm();
  const [status, setStatus] = useState<SubmitStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (readOnly || status === "submitting") return;

    const nextErrors = validateDiphtheriaLabForm(data, { caseContext });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("invalid");
      scrollToFirstError(nextErrors);
      return;
    }

    const payload = createDiphtheriaLabPayload(data, caseContext);
    setStatus("submitting");

    try {
      if (onSubmit) {
        await onSubmit(payload);
        setStatus("complete");
      } else {
        setStatus("ready");
      }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{
        width: "100%",
        maxWidth: 1008,
        mx: "auto",
        px: { xs: 1, sm: 2, md: 3 },
        py: { xs: 1, sm: 2 },
        display: "flex",
        flexDirection: "column",
        gap: 2,
        boxSizing: "border-box",
      }}
    >
      <SpecimenCollectionSection />
      <SpecimenConditionSection />
      <LabResultsSection />
      <DischargeDetailsSection />
      <ThirtyDayFollowUpSection />

      {!readOnly && (
        <>
          {status === "invalid" && Object.keys(errors).length > 0 && (
            <Alert severity="error" role="alert">
              Please review the highlighted fields before submitting.
            </Alert>
          )}

          {status === "ready" && (
            <Alert severity="success" role="status">
              The form is valid. Its payload is ready for NDSS integration.
            </Alert>
          )}

          {status === "complete" && (
            <Alert severity="success" role="status">
              The submission callback completed successfully.
            </Alert>
          )}

          {status === "failed" && (
            <Alert severity="error" role="alert">
              The submission callback could not complete. Please try again.
            </Alert>
          )}

          <FormActions
            submitting={status === "submitting"}
            submitLabel="Submit"
          />
        </>
      )}
    </Box>
  );
}

export default function DiphtheriaLabDemoPage({
  initialData,
  caseContext,
  readOnly = false,
  onSubmit,
}: DiphtheriaLabDemoPageProps) {
  return (
    <DiphtheriaLabFormProvider
      initialData={initialData}
      caseContext={caseContext}
      readOnly={readOnly}
    >
      <FormContents onSubmit={onSubmit} />
    </DiphtheriaLabFormProvider>
  );
}
