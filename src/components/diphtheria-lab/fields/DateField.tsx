import { useState, type ChangeEvent } from "react";
import {
  IconButton,
  Popover,
  TextField,
  type TextFieldProps,
} from "@mui/material";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";

import {
  isFutureDate,
  isValidDate,
  parseDate,
  toDisplayDate,
} from "../utils/dateUtils";

export interface DateFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  helperText?: string;
  placeholder?: string;
  fullWidth?: boolean;
  size?: TextFieldProps["size"];
  minDate?: string;
}

export default function DateField({
  label,
  value,
  onChange,
  id,
  name,
  required = false,
  disabled = false,
  readOnly = false,
  error = false,
  helperText,
  placeholder = "DD-MM-YYYY",
  fullWidth = true,
  size = "small",
  minDate,
}: DateFieldProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const parsedValue = parseDate(value);
  const parsedMinDate = minDate ? parseDate(minDate) : null;

  const dateError =
    value.trim() !== "" && !isValidDate(value)
      ? "Enter a valid date in DD-MM-YYYY format."
      : isFutureDate(value)
        ? "Future dates are not allowed."
        : parsedMinDate &&
            parsedValue &&
            parsedValue.isBefore(parsedMinDate, "day")
          ? "Date must not be before the preceding date."
          : undefined;

  function handleTextChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value);
  }

  function handleCalendarChange(nextDate: dayjs.Dayjs | null) {
    onChange(toDisplayDate(nextDate));
    setAnchor(null);
  }

  return (
    <>
      <TextField
        id={id ?? name}
        name={name}
        label={label}
        value={value}
        onChange={handleTextChange}
        required={required}
        disabled={disabled}
        fullWidth={fullWidth}
        size={size}
        placeholder={placeholder}
        error={error || Boolean(dateError)}
        helperText={dateError ?? helperText}
        slotProps={{
          htmlInput: {
            readOnly,
            "aria-label": label,
            "aria-invalid": error || Boolean(dateError),
          },
          input: {
            endAdornment: (
              <IconButton
                aria-label={`Choose ${label}`}
                disabled={disabled || readOnly}
                onClick={(event) => setAnchor(event.currentTarget)}
                edge="end"
                size="small"
              >
                <CalendarMonthOutlined fontSize="small" />
              </IconButton>
            ),
          },
        }}
      />

      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{ paper: { sx: { borderRadius: 2 } } }}
      >
        <DateCalendar
          value={parsedValue}
          onChange={handleCalendarChange}
          maxDate={dayjs().startOf("day")}
          minDate={parsedMinDate ?? undefined}
          disabled={disabled || readOnly}
        />
      </Popover>
    </>
  );
}
