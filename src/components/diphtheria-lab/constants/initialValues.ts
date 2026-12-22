import type {
  ClinicalSequelae,
  DiphtheriaLabFormData,
  PersonnelInformation,
  SpecimenCollectionData,
} from "../types/diphtheriaLab.types";

export function createPersonnel(): PersonnelInformation {
  return {
    name: "",
    designation: "",
    signature: "",
    date: "",
  };
}

export function createSequelae(): ClinicalSequelae {
  return {
    selected: [],
    other: "",
  };
}

export function createSpecimenCollection(): SpecimenCollectionData {
  return {
    specimensCollected: null,
    records: [],
    dateCollected: "",
    dateSentToLab: "",
    sampleTypes: [],
    coldChain: null,
    transportMedia: [],
    otherTransportMedia: "",
    labResult: null,
    resultDate: "",
  };
}

export function createInitialFormData(): DiphtheriaLabFormData {
  return {
    specimenCollection: createSpecimenCollection(),
    dischargeDetails: {
      dischargeDate: "",
      outcomes: [],
      deathDate: "",
      causeOfDeath: "",
      referredTo: "",
      referralDate: "",
      sequelae: createSequelae(),
      investigatedBy: createPersonnel(),
      reportSentBy: createPersonnel(),
    },
    thirtyDayFollowUp: {
      followUpDate: "",
      outcomes: [],
      deathDate: "",
      causeOfDeath: "",
      sequelae: createSequelae(),
      followedUpBy: createPersonnel(),
      reportSentBy: createPersonnel(),
    },
  };
}
