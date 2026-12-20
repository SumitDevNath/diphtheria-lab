import TextInputField, { type TextInputFieldProps } from "./TextInputField";

export type SignatureFieldProps = Omit<TextInputFieldProps, "label"> & {
  label?: string;
};

export default function SignatureField({
  label = "Signature",
  helperText = "Provisional text entry",
  ...props
}: SignatureFieldProps) {
  return (
    <TextInputField
      {...props}
      label={label}
      helperText={helperText}
      autoComplete="off"
    />
  );
}
