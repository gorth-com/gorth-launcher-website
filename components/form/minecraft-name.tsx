"use client";
import { useId } from "react";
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
import { friendshipInputSchema } from "@/schemas/profile";

export function MinecraftNameForm({
  initialName = "",
  submitLabel,
  description,
  pending,
  onSubmit,
}: {
  initialName?: string;
  submitLabel: string;
  description?: string;
  pending: boolean;
  onSubmit: (name: string) => Promise<unknown>;
}) {
  const id = useId();
  const form = useForm({
    defaultValues: { name: initialName },
    validators: { onSubmit: friendshipInputSchema },
    onSubmit: async ({ value }) => {
      await onSubmit(value.name);
    },
  });

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.Field name="name">
          {(field) => {
            const invalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={invalid}>
                <FieldLabel htmlFor={id}>Minecraft name</FieldLabel>
                <Input
                  id={id}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Minecraft name"
                  autoComplete="off"
                  required
                  minLength={3}
                  maxLength={16}
                  aria-invalid={invalid}
                  aria-describedby={
                    description ? id + "-description" : undefined
                  }
                />
                {description && (
                  <FieldDescription id={id + "-description"}>
                    {description}
                  </FieldDescription>
                )}
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
      </FieldGroup>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button
            className="self-start"
            type="submit"
            disabled={pending || submitting}
          >
            {submitLabel}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}
