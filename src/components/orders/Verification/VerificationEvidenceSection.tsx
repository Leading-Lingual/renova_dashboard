import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import  PictureOutlined from "@iconify-react/ant-design/picture-outlined";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface VerificationEvidenceSectionProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  isBuyer: boolean;
  disabled?: boolean;
}

export default function VerificationEvidenceSection<T extends FieldValues>({
  control,
  name,
  isBuyer,
  disabled = false,
}: VerificationEvidenceSectionProps<T>) {
  const inputId = "verification-evidence-upload";

  return (
    <section className="flex w-full flex-col gap-2 rounded-[8px] border border-black-50 p-4 lg:p-6">
      <h3 className="text-sm font-bold text-black-500 md:text-base">
        {isBuyer ? "Delivery Evidence" : "Handover Evidence"}
      </h3>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={inputId} className="text-m-medium text-brand-800">Picture</FieldLabel>
            <label htmlFor={inputId} className={`flex min-h-28 flex-col items-center justify-center gap-2 rounded-[8px] border border-black-200 px-4 py-5 text-center text-black-500 ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-black-50/40"}`}>
              <PictureOutlined className="size-5 md:size-6" aria-hidden="true" />
              <span className="text-s font-bold md:text-sm">Upload {isBuyer ? "Material" : "Handover"} Pictures</span>
              <span className="text-s text-black-500 md:text-sm">Add pictures of the materials and {isBuyer ? "their condition" : "handover"}.</span>
            </label>
            <input
              id={inputId}
              name={field.name}
              type="file"
              accept="image/*"
              disabled={disabled}
              multiple
              className="hidden"
              onChange={(event) => {
                const selectedFiles = Array.from(event.target.files ?? []);
                const existingFiles = Array.isArray(field.value)
                  ? (field.value as File[])
                  : [];
                const newFiles = selectedFiles.filter(
                  (selected) =>
                    !existingFiles.some(
                      (existing) =>
                        existing.name === selected.name &&
                        existing.size === selected.size &&
                        existing.lastModified === selected.lastModified,
                    ),
                );
                field.onChange([...existingFiles, ...newFiles]);
                // Let the same file be selected again after it has been removed.
                event.target.value = "";
              }}
            />
            {Array.isArray(field.value) && field.value.length > 0 && (
              <div className="flex flex-col gap-2">
                {field.value.map((file: File, index: number) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex min-w-0 items-center gap-3 rounded-[8px] bg-black-50/38 p-2.5"
                  >
                    <Image
                      width={64}
                      height={64}
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      unoptimized
                      className="size-12 shrink-0 rounded-[6px] object-cover md:size-16"
                    />
                    <span className="flex min-w-0 flex-col gap-1 text-left">
                      <span className="truncate text-s font-bold text-black-500 md:text-sm">
                        {file.name}
                      </span>
                      <span className="text-xs text-black-400">
                        {file.size < 1024 * 1024
                          ? `${Math.max(1, Math.round(file.size / 1024))} KB`
                          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`}
                      </span>
                    </span>
                    <Button
                      type="button"
                      disabled={disabled}
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove ${file.name}`}
                      onClick={() =>
                        field.onChange(
                          field.value.filter((_: File, fileIndex: number) => fileIndex !== index),
                        )
                      }
                      className="ml-auto text-danger-500 hover:bg-danger-50 hover:text-danger-900"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </section>
  );
}
