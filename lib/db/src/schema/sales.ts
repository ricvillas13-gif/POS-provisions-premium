import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  numeric,
  integer,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";
import { customersTable } from "./customers";
import { cashShiftsTable } from "./shifts";
import { productsTable } from "./products";
import { inventoryLotsTable } from "./inventory";

export const saleStatusEnum = pgEnum("sale_status", [
  "draft",
  "completed",
  "cancelled",
  "courtesy",
]);

export const paymentMethodEnum = pgEnum("payment_method", [
  "cash",
  "card",
  "transfer",
]);

export const discountTypeEnum = pgEnum("discount_type", [
  "line",
  "global",
  "courtesy",
]);

export const salesTable = pgTable("sales", {
  id: serial("id").primaryKey(),
  saleNumber: text("sale_number").notNull().unique(),
  shiftId: integer("shift_id")
    .notNull()
    .references(() => cashShiftsTable.id),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id),
  customerId: integer("customer_id").references(() => customersTable.id),
  status: saleStatusEnum("status").notNull().default("draft"),
  subtotal: numeric("subtotal", { precision: 12, scale: 2 }).notNull().default("0"),
  discountAmount: numeric("discount_amount", { precision: 12, scale: 2 }).notNull().default("0"),
  taxAmount: numeric("tax_amount", { precision: 12, scale: 2 }).notNull().default("0"),
  total: numeric("total", { precision: 12, scale: 2 }).notNull().default("0"),
  tipAmount: numeric("tip_amount", { precision: 12, scale: 2 }).notNull().default("0"),
  isGift: boolean("is_gift").notNull().default(false),
  ageConfirmed: boolean("age_confirmed").notNull().default(false),
  courtesyReason: text("courtesy_reason"),
  responsibleUserId: integer("responsible_user_id").references(() => usersTable.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const saleLinesTable = pgTable("sale_lines", {
  id: serial("id").primaryKey(),
  saleId: integer("sale_id")
    .notNull()
    .references(() => salesTable.id),
  productId: integer("product_id")
    .notNull()
    .references(() => productsTable.id),

  productNameSnapshot: text("product_name_snapshot").notNull(),
  skuSnapshot: text("sku_snapshot"),
  pluSnapshot: text("plu_snapshot"),
  unitOfSaleSnapshot: text("unit_of_sale_snapshot").notNull(),
  taxSnapshot: jsonb("tax_snapshot").notNull(),
  unitPriceSnapshot: numeric("unit_price_snapshot", { precision: 12, scale: 4 }).notNull(),

  quantity: numeric("quantity", { precision: 12, scale: 3 }).notNull(),
  weightKg: numeric("weight_kg", { precision: 12, scale: 3 }),
  tareKg: numeric("tare_kg", { precision: 12, scale: 3 }),
  cutWasteQty: numeric("cut_waste_qty", { precision: 12, scale: 3 }),

  unitPrice: numeric("unit_price", { precision: 12, scale: 4 }).notNull(),
  discountPct: numeric("discount_pct", { precision: 5, scale: 2 }).notNull().default("0"),
  lineTotal: numeric("line_total", { precision: 12, scale: 2 }).notNull(),
  notes: text("notes"),
});

export const saleLineLotAllocationsTable = pgTable("sale_line_lot_allocations", {
  id: serial("id").primaryKey(),
  saleLineId: integer("sale_line_id")
    .notNull()
    .references(() => saleLinesTable.id),
  lotId: integer("lot_id")
    .notNull()
    .references(() => inventoryLotsTable.id),
  quantity: numeric("quantity", { precision: 12, scale: 3 }).notNull(),
  unitCostSnapshot: numeric("unit_cost_snapshot", { precision: 12, scale: 4 }).notNull(),
});

export const paymentsTable = pgTable("payments", {
  id: serial("id").primaryKey(),
  saleId: integer("sale_id")
    .notNull()
    .references(() => salesTable.id),
  method: paymentMethodEnum("method").notNull(),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  changeGiven: numeric("change_given", { precision: 12, scale: 2 }),
  reference: text("reference"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const discountsTable = pgTable("discounts", {
  id: serial("id").primaryKey(),
  saleId: integer("sale_id")
    .notNull()
    .references(() => salesTable.id),
  saleLineId: integer("sale_line_id").references(() => saleLinesTable.id),
  discountType: discountTypeEnum("discount_type").notNull(),
  amountOrPct: numeric("amount_or_pct", { precision: 12, scale: 4 }).notNull(),
  isPercentage: boolean("is_percentage").notNull().default(true),
  authorizedBy: integer("authorized_by").references(() => usersTable.id),
  reason: text("reason"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const salesRelations = relations(salesTable, ({ one, many }) => ({
  shift: one(cashShiftsTable, { fields: [salesTable.shiftId], references: [cashShiftsTable.id] }),
  user: one(usersTable, { fields: [salesTable.userId], references: [usersTable.id] }),
  customer: one(customersTable, { fields: [salesTable.customerId], references: [customersTable.id] }),
  lines: many(saleLinesTable),
  payments: many(paymentsTable),
  discounts: many(discountsTable),
}));

export const saleLinesRelations = relations(saleLinesTable, ({ one, many }) => ({
  sale: one(salesTable, { fields: [saleLinesTable.saleId], references: [salesTable.id] }),
  product: one(productsTable, { fields: [saleLinesTable.productId], references: [productsTable.id] }),
  lotAllocations: many(saleLineLotAllocationsTable),
}));

export const saleLineLotAllocationsRelations = relations(saleLineLotAllocationsTable, ({ one }) => ({
  saleLine: one(saleLinesTable, {
    fields: [saleLineLotAllocationsTable.saleLineId],
    references: [saleLinesTable.id],
  }),
  lot: one(inventoryLotsTable, {
    fields: [saleLineLotAllocationsTable.lotId],
    references: [inventoryLotsTable.id],
  }),
}));

export const insertSaleSchema = createInsertSchema(salesTable).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});
export type InsertSale = z.infer<typeof insertSaleSchema>;
export type Sale = typeof salesTable.$inferSelect;
export type SaleLine = typeof saleLinesTable.$inferSelect;
export type Payment = typeof paymentsTable.$inferSelect;
