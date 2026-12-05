"use client";

import { useId, useRef } from "react";
import { useForm } from "@gorth-com/primitive/cores/tanstack/form";
import { Button } from "@gorth-com/primitive/custom/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@gorth-com/primitive/default/field";
import { Input } from "@gorth-com/primitive/default/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@gorth-com/primitive/custom/select";
import {
  skinUploadFormSchema,
  type SkinUploadFormValues,
} from "@/schemas/skin-form";

export function SkinUploadForm({
  model,
  pending,
  onModelChange,
  onFileChange,
  onSubmit,
}: {
  model: SkinUploadFormValues["model"];
  pending: boolean;
  onModelChange: (model: SkinUploadFormValues["model"]) => void;
  onFileChange: (file: File | null) => void;
  onSubmit: (data: FormData) => Promise<boolean>;
}) {
  const id = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const form = useForm({
    defaultValues: { model, name: "", file: null } as SkinUploadFormValues,
    validators: { onSubmit: skinUploadFormSchema },
    onSubmit: async ({ value, formApi }) => {
      if (!value.file) return;
      const data = new FormData();
      data.set("name", value.name);
      data.set("model", value.model);
      data.set("file", value.file);
      if (await onSubmit(data)) {
        formApi.reset({ name: "", model: value.model, file: null });
        if (fileInput.current) fileInput.current.value = "";
        onFileChange(null);
      }
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.Field name="name">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={id + "-name"}>Name</FieldLabel>
                  <Input
                    id={id + "-name"}
                    name={field.name}
                    value={field.state.value}
                    required
                    maxLength={80}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    placeholder="My skin"
                    aria-invalid={invalid}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="model">
            {(field) => (
              <Field>
                <FieldLabel htmlFor={id + "-model"}>Model</FieldLabel>
                <Select
                  value={field.state.value}
                  name={field.name}
                  onValueChange={(value) => {
                    if (value === "classic" || value === "slim") {
                      field.handleChange(value);
                      onModelChange(value);
                    }
                  }}
                >
                  <SelectTrigger
                    id={id + "-model"}
                    className="w-full"
                    onBlur={field.handleBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="classic">Classic</SelectItem>
                      <SelectItem value="slim">Slim</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            )}
          </form.Field>
          <form.Field name="file">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={id + "-file"}>PNG file</FieldLabel>
                  <Input
                    id={id + "-file"}
                    ref={fileInput}
                    name={field.name}
                    type="file"
                    accept="image/png"
                    required
                    aria-invalid={invalid}
                    aria-describedby={id + "-help"}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0] ?? null;
                      field.handleChange(file);
                      onFileChange(file);
                    }}
                  />
                  <FieldDescription id={id + "-help"}>
                    64×64 pixels · Classic also supports 64×32 · Maximum 256 KB
                  </FieldDescription>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(submitting) => (
              <Button
                className="self-end"
                type="submit"
                disabled={pending || submitting}
              >
                Upload
              </Button>
            )}
          </form.Subscribe>
        </div>
      </FieldGroup>
    </form>
  );
}
