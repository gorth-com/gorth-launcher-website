import { z } from "@gorth-com/structure/cores/zod";
import { skinInputSchema } from "@/schemas/skin";

export const skinUploadFormSchema = skinInputSchema.extend({
  file: z
    .file()
    .nullable()
    .refine(
      (file) => Boolean(file?.size) && file!.size <= 256 * 1024,
      "Choose a PNG file up to 256 KB.",
    ),
});

export type SkinUploadFormValues = z.input<typeof skinUploadFormSchema>;
