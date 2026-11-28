import { z } from "zod";

// ---------------------------------------------------------------------------
// Helpers. Use these in your schemas.
// ---------------------------------------------------------------------------

/** The id of an entity of the given type, e.g. id("Supplier"). */
export const id = <T extends string>(_entity: T) =>
  z.string().min(1).brand<`${T}Id`>();

/** A reference to another entity, by its id, e.g. ref("Supplier"). */
export const ref = <T extends string>(entity: T) => id(entity);

/** A calendar day with no time and no time zone, e.g. "2026-12-03". */
export const localDate = () =>
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((s) => !Number.isNaN(Date.parse(`${s}T00:00:00Z`)), "invalid date")
    .brand<"LocalDate">();

/** An exact moment in time, as an ISO 8601 string with an offset. */
export const instant = () => z.iso.datetime({ offset: true }).brand<"Instant">();

/** A whole, non-negative amount. */
export const quantity = () => z.number().int().nonnegative();

// ---------------------------------------------------------------------------
// Example entity, showing the conventions.
// ---------------------------------------------------------------------------

export const ProductCategory = z.object({
  id: id("ProductCategory"),
  name: z.string().min(1),
  parentId: ref("ProductCategory").optional(),
});
export type ProductCategory = z.infer<typeof ProductCategory>;

// ---------------------------------------------------------------------------
// Your model goes below.
// ---------------------------------------------------------------------------

