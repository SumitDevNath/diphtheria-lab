import type { CLINICAL_SEQUELAE } from "../constants/clinicalSequelaeConstants";
import type { DISCHARGE_OUTCOMES } from "../constants/dischargeConstants";
import type { FOLLOW_UP_OUTCOMES } from "../constants/followUpConstants";
import type {
  LAB_RESULTS,
  SAMPLE_TYPES,
  TRANSPORT_MEDIA,
  YES_NO_OPTIONS,
} from "../constants/specimenConstants";

type OptionValue<T extends readonly { value: string }[]> = T[number]["value"];

export type YesNo = OptionValue<typeof YES_NO_OPTIONS> | null;
export type SpecimenType = OptionValue<typeof SAMPLE_TYPES>;
export type TransportMedia = OptionValue<typeof TRANSPORT_MEDIA>;
export type DiphtheriaLabResult = OptionValue<typeof LAB_RESULTS> | null;
export type DischargeOutcome = OptionValue<typeof DISCHARGE_OUTCOMES>;
export type FollowUpOutcome = OptionValue<typeof FOLLOW_UP_OUTCOMES>;
export type ClinicalSequela = OptionValue<typeof CLINICAL_SEQUELAE>;
export type ConditionAnswer = YesNo | "unknown";
export type SpecimenDisposition = "accepted" | "rejected" | null;
export interface SpecimenReceipt {
  specimenRecordId: string;
  dateReceived: string;
  correctlyLabelled: ConditionAnswer;
  appropriateTransportMedium: ConditionAnswer;
  appropriateTemperature: ConditionAnswer;
  containerIntact: ConditionAnswer;
  observations: string;
  disposition: SpecimenDisposition;
  confirmed: boolean;
}

export type ReceiptInput = Omit<
  SpecimenReceipt,
  "specimenRecordId" | "confirmed"
>;

export type ReceiptField = keyof ReceiptInput;
export type ReceiptErrorPath = `specimenReceipt.${string}.${ReceiptField}`;
export type ReceiptErrors = Partial<Record<ReceiptField, string>>;
export interface SpecimenRecord {
  id: string;
  type: SpecimenType | null;
  dateCollected: string;
  dateSentToLab: string;
  status: "draft" | "collected" | "rejected";
  specimenId?: string;
  collectedBy?: string;
  receipt?: SpecimenReceipt;
}

export interface SpecimenCollectionData {
  records: SpecimenRecord[];
  specimensCollected: YesNo;
  dateCollected: string;
  dateSentToLab: string;
  coldChain: YesNo;
  sampleTypes: SpecimenType[];
  transportMedia: TransportMedia[];
  otherTransportMedia: string;
  labResult: DiphtheriaLabResult;
  resultDate: string;
}
export interface PersonnelInformation {
  name: string;
  designation: string;
  signature: string;
  date: string;
}

export interface ClinicalSequelae {
  selected: ClinicalSequela[];
  other: string;
}

interface OutcomeDetails {
  deathDate: string;
  causeOfDeath: string;
  sequelae: ClinicalSequelae;
  reportSentBy: PersonnelInformation;
}

export interface DischargeDetailsData extends OutcomeDetails {
  dischargeDate: string;
  outcomes: DischargeOutcome[];
  referredTo: string;
  referralDate: string;
  investigatedBy: PersonnelInformation;
}

export interface ThirtyDayFollowUpData extends OutcomeDetails {
  followUpDate: string;
  outcomes: FollowUpOutcome[];
  followedUpBy: PersonnelInformation;
}

export interface DiphtheriaLabFormData {
  specimenCollection: SpecimenCollectionData;
  dischargeDetails: DischargeDetailsData;
  thirtyDayFollowUp: ThirtyDayFollowUpData;
}

export interface CaseContext {
  classification?: string;
  initialInvestigationDate?: string;
  followUpApplicable?: boolean;
}

type FieldPaths<T> = {
  [K in keyof T & string]: T[K] extends readonly unknown[]
    ? K
    : T[K] extends object
      ? `${K}.${FieldPaths<T[K]>}`
      : K;
}[keyof T & string];

export type FieldPath = FieldPaths<DiphtheriaLabFormData>;
export type FormErrors = Partial<Record<FieldPath | ReceiptErrorPath, string>>;
export type FieldRequirements = Partial<Record<FieldPath, boolean>>;
