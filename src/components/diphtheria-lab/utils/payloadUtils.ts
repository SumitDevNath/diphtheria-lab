import { createSpecimenCollection } from "../constants/initialValues";
import type {
  CaseContext,
  ClinicalSequelae,
  DiphtheriaLabFormData,
  DischargeDetailsData,
  FollowUpOutcome,
  SpecimenCollectionData,
  ThirtyDayFollowUpData,
} from "../types/diphtheriaLab.types";

import { isFollowUpApplicable } from "./applicability";

export type DiphtheriaLabPayload = Omit<
  DiphtheriaLabFormData,
  "thirtyDayFollowUp"
> & {
  thirtyDayFollowUp?: ThirtyDayFollowUpData;
};

function cleanSequelae(value: ClinicalSequelae): ClinicalSequelae {
  const selected = [...new Set(value.selected)];

  return {
    selected,
    other: selected.includes("other") ? value.other : "",
  };
}

function cleanDischarge(value: DischargeDetailsData): DischargeDetailsData {
  const outcomes = [...new Set(value.outcomes)];
  const hasDeath = outcomes.includes("death");
  const hasReferral = outcomes.includes("referred");
  const hasSequelae = outcomes.includes("sequelae");

  return {
    ...value,
    outcomes,
    deathDate: hasDeath ? value.deathDate : "",
    causeOfDeath: hasDeath ? value.causeOfDeath : "",
    referredTo: hasReferral ? value.referredTo : "",
    referralDate: hasReferral ? value.referralDate : "",
    sequelae: hasSequelae
      ? cleanSequelae(value.sequelae)
      : {
          selected: [],
          other: "",
        },

    investigatedBy: {
      ...value.investigatedBy,
    },

    reportSentBy: {
      ...value.reportSentBy,
    },
  };
}

function cleanFollowUp(value: ThirtyDayFollowUpData): ThirtyDayFollowUpData {
  const outcomes = [...new Set<FollowUpOutcome>(value.outcomes)];
  const hasDeath = outcomes.includes("death");
  const hasSequelae = outcomes.includes("sequelae");

  return {
    ...value,
    outcomes,
    deathDate: hasDeath ? value.deathDate : "",
    causeOfDeath: hasDeath ? value.causeOfDeath : "",
    sequelae: hasSequelae
      ? cleanSequelae(value.sequelae)
      : {
          selected: [],
          other: "",
        },

    followedUpBy: {
      ...value.followedUpBy,
    },

    reportSentBy: {
      ...value.reportSentBy,
    },
  };
}

function cleanSpecimen(value: SpecimenCollectionData): SpecimenCollectionData {
  if (value.specimensCollected !== "yes") {
    return {
      ...createSpecimenCollection(),
      specimensCollected: value.specimensCollected,
    };
  }

  return {
    ...value,
    records: value.records.map((record) => {
      const clonedRecord = structuredClone(record);
      const receipt = clonedRecord.receipt;

      if (receipt) {
        receipt.transportMedia = [...new Set(receipt.transportMedia)];

        if (!receipt.transportMedia.includes("other")) {
          receipt.otherTransportMedia = "";
        }
      }

      return clonedRecord;
    }),
    sampleTypes: [...new Set(value.sampleTypes)],
  };
}

export function createDiphtheriaLabPayload(
  data: DiphtheriaLabFormData,
  caseContext?: CaseContext,
): DiphtheriaLabPayload {
  const payload: DiphtheriaLabPayload = {
    specimenCollection: cleanSpecimen(data.specimenCollection),
    dischargeDetails: cleanDischarge(data.dischargeDetails),
  };

  if (isFollowUpApplicable(caseContext)) {
    payload.thirtyDayFollowUp = cleanFollowUp(data.thirtyDayFollowUp);
  }

  return payload;
}
