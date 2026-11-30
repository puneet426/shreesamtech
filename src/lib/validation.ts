import { z } from "zod";

const clean = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((s) => s.replace(/[<>]/g, "").replace(/\s+/g, " "));

const optional = (max: number) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), clean(max).optional());

export const enquirySchema = z.object({
  name: clean(80).pipe(z.string().min(2, "Please enter your name")),
  phone: z
    .string()
    .trim()
    .transform((s) => s.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")),
  email: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().trim().email("Enter a valid email").max(120).optional(),
  ),
  service: clean(60).pipe(z.string().min(1, "Pick a service")),
  package: optional(80),
  timeSlot: z.enum(["Morning", "Afternoon", "Evening"]).optional(),
  city: optional(60),
  eventDate: optional(30),
  message: optional(1500),
  source: clean(40).default("website"),
  // Spam traps: `company` must stay empty, `startedAt` is when the form loaded.
  company: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().int().positive(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
