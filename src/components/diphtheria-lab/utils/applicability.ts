import type {
  CaseContext,
  DiphtheriaLabFormData,
  FieldPath,
} from "../types/diphtheriaLab.types";

import { createInitialFormData } from "../constants/initialValues";

function collectPaths(value: unknown, prefix = "", paths = new Set<string>()) {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      collectPaths(child, prefix ? `${prefix}.${key}` : key, paths);
    }
  } else if (prefix) {
    paths.add(prefix);
  }

  return paths;
}

const validFieldPaths = collectPaths(createInitialFormData());

export function isFieldPath(path: string): path is FieldPath {
  return validFieldPaths.has(path);
}

export function isFollowUpApplicable(caseContext?: CaseContext): boolean {
  return caseContext?.followUpApplicable ?? true;
}

export function isFieldApplicable(
  path: FieldPath,
  data: DiphtheriaLabFormData,
  caseContext?: CaseContext,
): boolean {
  if (path.startsWith("thirtyDayFollowUp.")) {
    if (!isFollowUpApplicable(caseContext)) {
      return false;
    }

    const followUp = data.thirtyDayFollowUp;

    if (
      path === "thirtyDayFollowUp.deathDate" ||
      path === "thirtyDayFollowUp.causeOfDeath"
    ) {
      return followUp.outcomes.includes("death");
    }

    if (path === "thirtyDayFollowUp.sequelae.selected") {
      return followUp.outcomes.includes("sequelae");
    }

    if (path === "thirtyDayFollowUp.sequelae.other") {
      return (
        followUp.outcomes.includes("sequelae") &&
        followUp.sequelae.selected.includes("other")
      );
    }

    return true;
  }

  if (
    path.startsWith("specimenCollection.") &&
    path !== "specimenCollection.specimensCollected"
  ) {
    const specimen = data.specimenCollection;

    if (specimen.specimensCollected !== "yes") {
      return false;
    }

    if (path === "specimenCollection.otherTransportMedia") {
      return specimen.transportMedia.includes("other");
    }

    return true;
  }

  if (path.startsWith("dischargeDetails.")) {
    const discharge = data.dischargeDetails;

    if (
      path === "dischargeDetails.deathDate" ||
      path === "dischargeDetails.causeOfDeath"
    ) {
      return discharge.outcomes.includes("death");
    }

    if (
      path === "dischargeDetails.referredTo" ||
      path === "dischargeDetails.referralDate"
    ) {
      return discharge.outcomes.includes("referred");
    }

    if (path === "dischargeDetails.sequelae.selected") {
      return discharge.outcomes.includes("sequelae");
    }

    if (path === "dischargeDetails.sequelae.other") {
      return (
        discharge.outcomes.includes("sequelae") &&
        discharge.sequelae.selected.includes("other")
      );
    }
  }

  return true;
}
