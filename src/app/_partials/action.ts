"use server";

import { db } from "@/lib/database";
import z from "zod";
import { materialOut as materialOutTable } from "@/lib/schema";

const materialOutSchema = z.object({
  item: z.string(),
  amount: z.string(),
  location: z.string(),
});

/* eslint-disable @typescript-eslint/no-explicit-any */
export const materialOut = async (_: any, formDate: FormData) => {
  const result = materialOutSchema.safeParse(Object.fromEntries(formDate));

  if (!result.success) {
    return {
      success: false,
      errors: z.treeifyError(result.error),
      type: "validation",
    };
  }

  try {
    await db.insert(materialOutTable).values({
      item: result.data.item,
      amount: result.data.amount,
      location: result.data.location,
      date: new Date().toISOString(),
    });

    return {
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message ?? "Database insert failed",
      type: "insert",
    };
  }
};
