import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import { Field, FieldError } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface VerificationChoiceProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  options: { value: string; label: string }[];
  columns?: 2 | 3;
  disabled?: boolean;
}

export default function VerificationChoice<T extends FieldValues>({
  control,
  name,
  options,
  columns = 2,
  disabled = false,
}: VerificationChoiceProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <RadioGroup
            disabled={disabled}
            value={field.value ?? ""}
            onValueChange={field.onChange}
            onBlur={field.onBlur}
            aria-invalid={fieldState.invalid}
            className={`grid gap-2.5 md:gap-3 ${columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
          >
            {options.map((option) => (
              <label
                key={option.value}
                htmlFor={`${field.name}-${option.value}`}
                className={`flex w-full items-center gap-2.5 rounded-[8px] border border-black-50 p-2.5 text-black-500 md:gap-3 md:p-3 ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
              >
                <RadioGroupItem
                  id={`${field.name}-${option.value}`}
                  value={option.value}
                  disabled={disabled}
                  className="size-5 border-4 md:size-6"
                />
                <span className="text-s md:text-sm">{option.label}</span>
              </label>
            ))}
          </RadioGroup>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
