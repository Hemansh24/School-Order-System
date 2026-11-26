import { isGroupOrder, isPooledOrder } from "../order-model";
import { z } from "zod";

export const orderTypeSchema = z.enum(["descriptive", "ambiguous"]);
export const billingToTypeSchema = z.enum(["school", "vendor", "group", "individual"]);
export const shippingToTypeSchema = z.enum(["school", "vendor", "group", "individual"]);
export const orderStatusSchema = z.enum([
  "pending",
  "finalized",
  "dispatched",
  "cancelled"
]);

const isoDate = z
  .string()
  .min(1, "Date is required")
  .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid date");
const itemCodeSchema = z
  .string()
  .trim()
  .min(1, "Item code is required");

export const sheet1Schema = z
  .object({
    sessionYear: z.string().trim().default(""),
    orderPlacedDate: isoDate,
    orderReceivedDate: z.union([isoDate, z.literal("")]).default(""),
    expectedDeliveryDate: z.union([isoDate, z.literal("")]).default(""),
    billingToType: billingToTypeSchema,
    billingToCode: z.string().trim().default(""),
    billingToName: z.string().trim().min(1, "Billing name is required"),
    billingAddress: z.string().trim().optional(),
    shippingToType: shippingToTypeSchema,
    shippingToCode: z.string().trim().default(""),
    shippingToName: z.string().trim().min(1, "Shipping name is required"),
    shippingToSummary: z.string().trim().min(1, "Shipping address is required"),
    orderType: orderTypeSchema,
    descriptiveMode: z.enum(["individual", "multiple_schools", "multiple_group", "allocated_schools", "allocated_group"]).optional(),
    endUserGroupCode: z.string().trim().optional(),
    schoolGroupId: z.number().int().positive().optional(),
    schoolGroupLocationId: z.number().int().positive().optional(),
    booksellerType: z.string().optional(),
    booksellerRating: z.string().optional(),
    booksellerDiscount: z.string().trim().max(500, "Discount is too long.").nullable().optional(),
    discountMode: z.enum(["auto", "manual"]).optional(),
    contactNumbers: z.array(z.string().trim().refine(
      value => !value || (/^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15),
      "Enter a valid contact number (7–15 digits)"
    )).optional(),
    pendingPayment: z.boolean().default(false),
    commissionEnabled: z.boolean().optional(),
    commissionPartyType: z.enum(["school", "vendor", "group", "individual", "executive", "bookseller_executive", "organisation_incumbent", "christian_incumbent"]).optional(),
    commissionOrganisationIncumbentId: z.number().int().positive().optional(),
    commissionChristianIncumbentId: z.number().int().positive().optional(),
    commissionOrganisationCode: z.string().optional(),
    commissionBooksellerExecutiveId: z.number().int().positive().optional(),
    commissionPartyName: z.string().optional(),
    commissionPbsCode: z.string().optional(),
    commissionPartyCode: z.string().trim().optional(),
    commissionPercentage: z.preprocess(
      value => value === null || (typeof value === "string" && !value.trim()) ? undefined : value,
      z.coerce.number().finite().min(0).max(100).optional()
    ),
    notes: z.string().optional()
  })
  .refine(
    (data) => !data.orderReceivedDate || new Date(data.orderPlacedDate) <= new Date(data.orderReceivedDate),
    {
      message: "Order received date cannot be before order placed date",
      path: ["orderReceivedDate"]
    }
  )
  .refine(
    (data) => !data.expectedDeliveryDate || !data.orderReceivedDate || new Date(data.expectedDeliveryDate) >= new Date(data.orderReceivedDate),
    {
      message: "Expected delivery date cannot be before order received date",
      path: ["expectedDeliveryDate"]
    }
  )
  .superRefine((data, ctx) => {
    if (!data.commissionEnabled) return;
    if (!data.commissionPartyCode) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["commissionPartyCode"], message: "Enter a commissioned party name or code" });
    }
    if (data.commissionPartyType === "bookseller_executive" && !data.commissionBooksellerExecutiveId) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["commissionPartyCode"], message: "Select a bookseller executive from the existing records" });
    }
    if ((data.commissionPartyType === "organisation_incumbent" && !data.commissionOrganisationIncumbentId) ||
        (data.commissionPartyType === "christian_incumbent" && !data.commissionChristianIncumbentId)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["commissionPartyCode"], message: "Select an incumbent from the existing records" });
    }
    if (data.commissionPercentage === undefined) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["commissionPercentage"], message: "Percentage is required" });
    }
  })
  .transform(data => data.commissionEnabled ? data : {
    ...data, commissionPartyType: undefined, commissionPartyCode: undefined, commissionPercentage: undefined,
    commissionBooksellerExecutiveId: undefined, commissionPartyName: undefined, commissionPbsCode: undefined,
    commissionOrganisationIncumbentId: undefined, commissionChristianIncumbentId: undefined, commissionOrganisationCode: undefined
  });

export const sheet2ARowSchema = z.object({
  schoolCode: z.string().min(1, "School code is required"),
  schoolName: z.string().min(1, "School name is required"),
  itemCode: itemCodeSchema,
  itemName: z.string().min(1, "Item name is required"),
  quantity: z.coerce.number().int().positive("Quantity must be greater than 0"),
  notes: z.string().optional()
});

export const sheet2B2RowSchema = z.object({
  itemCode: itemCodeSchema,
  itemName: z.string().min(1, "Item name is required"),
  groupedQuantity: z.coerce
    .number()
    .int()
    .positive("Grouped quantity must be greater than 0"),
  notes: z.string().optional()
});

export const sheet2C1RowSchema = z.object({
  schoolCode: z.string().min(1, "School code is required"),
  schoolName: z.string().min(1, "School name is required"),
  notes: z.string().optional()
});

export const sheet2C2RowSchema = z.object({
  itemCode: itemCodeSchema,
  itemName: z.string().min(1, "Item name is required"),
  pooledQuantity: z.coerce.number().int().positive("Pooled quantity must be greater than 0"),
  notes: z.string().optional()
});

export const createOrderSchema = z
  .object({
    schoolExecutives: z.array(z.object({
      schoolCode: z.string().trim().min(1),
      incumbentCode: z.string().trim().min(1).transform(value => value.toUpperCase()).nullable().optional(),
      executiveSource: z.enum(["executive", "bookseller", "christian"]).optional(),
      booksellerExecutiveId: z.number().int().positive().nullable().optional(),
      christianIncumbentId: z.number().int().positive().nullable().optional(),
      name: z.string().trim().max(200),
      updateDefault: z.boolean().optional()
    })).optional(),
    sheet1: sheet1Schema,
    descriptiveRows: z.array(sheet2ARowSchema).default([]),
    ambiguousItems: z.array(sheet2B2RowSchema).default([]),
    combinedSchools: z.array(sheet2C1RowSchema).default([]),
    combinedItems: z.array(sheet2C2RowSchema).default([])
  })
  .superRefine((data, ctx) => {
    const { orderType, descriptiveMode } = data.sheet1;
    const group = isGroupOrder(data.sheet1);
    const pooled = isPooledOrder(data.sheet1);
    const school = orderType === "descriptive" && !pooled;
    const issue = (path: string[], message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path, message });
    const assignments = data.schoolExecutives ?? [];
    const endSchools = new Set((pooled ? data.combinedSchools : data.descriptiveRows).map(row => row.schoolCode));
    if (new Set(assignments.map(row => row.schoolCode)).size !== assignments.length) issue(["schoolExecutives"], "Duplicate executive assignments are not allowed");
    if (assignments.some(row => orderType !== "descriptive" || !endSchools.has(row.schoolCode))) issue(["schoolExecutives"], "Executive assignments must belong to selected end schools");
    if (assignments.some(row => row.incumbentCode && !row.name)) issue(["schoolExecutives"], "An executive selection must include its name");
    if (assignments.some(row => row.incumbentCode && ((row.executiveSource === "bookseller" && !row.booksellerExecutiveId) ||
        (row.executiveSource === "christian" && !row.christianIncumbentId)))) issue(["schoolExecutives"], "Select an executive record from the eligible source");
    for (const party of ["billing", "shipping"] as const) {
      if (data.sheet1[`${party}ToType`] !== "individual" && !data.sheet1[`${party}ToCode`]) {
        issue(["sheet1", `${party}ToCode`], "Select a reference or choose Individual / manual entry");
      }
    }
    if (school && !data.descriptiveRows.length) issue(["descriptiveRows"], "Add at least one school item quantity");
    if (school && !["allocated_schools", "allocated_group"].includes(descriptiveMode ?? "") && new Set(data.descriptiveRows.map(row => row.schoolCode)).size > 1) issue(["descriptiveRows"], "Individual orders must contain exactly one school");
    if (group && !data.sheet1.endUserGroupCode) issue(["sheet1", "endUserGroupCode"], "Select an end-school group");
    if (pooled) {
      if (group && !data.sheet1.endUserGroupCode) issue(["sheet1", "endUserGroupCode"], "Select an end-school group");
      if (data.combinedSchools.length < (group ? 1 : 2)) issue(["combinedSchools"], group ? "Group orders require participating schools" : "Multiple school orders require at least two schools");
      if (!data.combinedItems.length) issue(["combinedItems"], "Multiple orders require pooled items");
    }
    if (orderType === "ambiguous" && !data.ambiguousItems.length) issue(["ambiguousItems"], "Add at least one grouped item quantity");
    if ((!school && data.descriptiveRows.length) || (!pooled && (data.combinedSchools.length || data.combinedItems.length)) || (orderType !== "ambiguous" && data.ambiguousItems.length)) {
      issue(["sheet1", "orderType"], "Remove rows belonging to another order type or descriptive mode");
    }
    for (const [name, keys] of [
      ["descriptiveRows", data.descriptiveRows.map(row => `${row.schoolCode}:${row.itemCode}`)],
      ["combinedSchools", data.combinedSchools.map(row => row.schoolCode)],
      ["combinedItems", data.combinedItems.map(row => row.itemCode)],
      ["ambiguousItems", data.ambiguousItems.map(row => row.itemCode)]
    ] as const) {
      if (new Set(keys).size !== keys.length) issue([name], "Duplicate entries are not allowed");
    }
  });

export const finalizationUpdateSchema = z.object({
  discountPercentage: z.coerce.number().min(0).max(100).optional(),
  acceptedByClient: z.boolean().optional(),
  paymentReceived: z.boolean().optional(),
  cancelOrOnHoldStatus: z.enum(["active", "cancelled", "on_hold"]).optional()
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
