import type {
  FieldPath,
  FormErrors,
  ReceiptErrorPath,
} from "../types/diphtheriaLab.types";

import { isReceiptErrorPath } from "./specimenReceipt";

import { isFieldPath } from "./applicability";

function findErrorTarget(
  path: FieldPath | ReceiptErrorPath,
): HTMLElement | null {
  const exact = document.getElementsByName(path).item(0);

  if (exact instanceof HTMLElement) {
    return exact;
  }

  const relatedControl = Array.from(
    document.querySelectorAll<HTMLElement>("[name]"),
  ).find((element) => element.getAttribute("name")?.startsWith(`${path}.`));

  if (relatedControl) {
    return relatedControl;
  }

  const label = document.getElementById(`${path}-label`);

  if (!label) {
    return null;
  }

  return (
    label.parentElement?.querySelector<HTMLElement>(
      "input:not([type=hidden]), textarea, button, [tabindex]:not([tabindex='-1'])",
    ) ?? label
  );
}

export function scrollToFirstError(
  errors: FormErrors,
): FieldPath | ReceiptErrorPath | null {
  const path = Object.keys(errors).find(
    (key): key is FieldPath | ReceiptErrorPath =>
      isFieldPath(key) || isReceiptErrorPath(key),
  );

  if (!path) {
    return null;
  }

  const target = findErrorTarget(path);

  target?.scrollIntoView({
    behavior: "smooth",

    block: "center",
  });

  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLButtonElement
  ) {
    target.focus({
      preventScroll: true,
    });
  }

  return path;
}
