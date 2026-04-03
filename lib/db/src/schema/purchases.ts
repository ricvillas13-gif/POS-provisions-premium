import {
  pgTable,
  serial,
  text,
  timestamp,
  numeric,
  integer,
  pgEnum,
  date,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { suppliersTable } from "./suppliers";
import { productsTable } from "./products";
import { usersTable } from "./users";

export const poStatusEnum = pgEnum("po_status", [
  "draft",
  "sent",
  "partial",
  "received",
  "cancelled",
]);

export const receiptStatusEnum = pgEnum("receipt_status", ["partial", "complete"]);

export const purchaseOrdersTable = pgTable("purchase_orders", {
  id: serial("id").primaryKey(),
  supplierId: integer("supplier_id")
    .notNull()
    .references(() => suppliersTable.id),
  status: poStatusEnum("status").notNull().default("draft"),
  expectedDate: date("expected_date"),
  notes: text("notes"),
  createdBy: integer("created_by")
    .notNull()
    .references(() => usersTable.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const purchaseOrderLinesTable = pgTable("purchase_order_lines", {
  id: serial("id").primaryKey(),
  poId: integer("po_id")
    .notNull()
    .references(() => purchaseOrdersTable.id),
  productId: integer("product_id")
    .notNull()
    .references(() => productsTable.id),
  quantityOrdered: numeric("quantity_ordered", { precision: 12, scale: 3 }).notNull(),
  unitCost: numeric("unit_cost", { precision: 12, scale: 4 }).notNull(),
  notes: text("notes"),
});

export const receiptsTable = pgTable("receipts", {
  id: serial("id").primaryKey(),
  poId: integer("po_id").references(() => purchaseOrdersTable.id),
  supplierId: integer("supplier_id")
    .notNull()
    .references(() => suppliersTable.id),
  receivedBy: integer("received_by")
    .notNull()
    .references(() => usersTable.id),
  status: receiptStatusEnum("status").notNull().default("complete"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const receiptLinesTable = pgTable("receipt_lines", {
  id: serial("id").primaryKey(),
  receiptId: integer("receipt_id")
    .notNull()
    .references(() => receiptsTable.id),
  productId: integer("product_id")
    .notNull()
    .references(() => productsTable.id),
  lotCode: text("lot_code"),
  expirationDate: date("expiration_date"),
  receivedDate: date("received_date").notNull(),
  quantityReceived: numeric("quantity_received", { precision: 12, scale: 3 }).notNull(),
  unitCost: numeric("unit_cost", { precision: 12, scale: 4 }).notNull(),
});

export const purchaseOrdersRelations = relations(purchaseOrdersTable, ({ one, many }) => ({
  supplier: one(suppliersTable, {
    fields: [purchaseOrdersTable.supplierId],
    references: [suppliersTable.id],
  }),
  createdByUser: one(usersTable, {
    fields: [purchaseOrdersTable.createdBy],
    references: [usersTable.id],
  }),
  lines: many(purchaseOrderLinesTable),
  receipts: many(receiptsTable),
}));

export const receiptsRelations = relations(receiptsTable, ({ one, many }) => ({
  purchaseOrder: one(purchaseOrdersTable, {
    fields: [receiptsTable.poId],
    references: [purchaseOrdersTable.id],
  }),
  supplier: one(suppliersTable, {
    fields: [receiptsTable.supplierId],
    references: [suppliersTable.id],
  }),
  receivedByUser: one(usersTable, {
    fields: [receiptsTable.receivedBy],
    references: [usersTable.id],
  }),
  lines: many(receiptLinesTable),
}));

export const receiptLinesRelations = relations(receiptLinesTable, ({ one }) => ({
  receipt: one(receiptsTable, {
    fields: [receiptLinesTable.receiptId],
    references: [receiptsTable.id],
  }),
  product: one(productsTable, {
    fields: [receiptLinesTable.productId],
    references: [productsTable.id],
  }),
}));

export const insertReceiptLineSchema = createInsertSchema(receiptLinesTable).omit({ id: true });
export type InsertReceiptLine = z.infer<typeof insertReceiptLineSchema>;
export type ReceiptLine = typeof receiptLinesTable.$inferSelect;
export type Receipt = typeof receiptsTable.$inferSelect;
export type PurchaseOrder = typeof purchaseOrdersTable.$inferSelect;
