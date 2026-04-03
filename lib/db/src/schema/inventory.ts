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
import { productsTable } from "./products";
import { suppliersTable } from "./suppliers";
import { receiptLinesTable } from "./purchases";
import { usersTable } from "./users";

export const movementTypeEnum = pgEnum("movement_type", [
  "purchase_receipt",
  "sale",
  "adjustment",
  "spoilage",
  "shrinkage",
  "internal_consumption",
  "courtesy",
  "count_reconciliation",
]);

export const inventoryLotsTable = pgTable("inventory_lots", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .notNull()
    .references(() => productsTable.id),
  supplierId: integer("supplier_id").references(() => suppliersTable.id),
  receiptLineId: integer("receipt_line_id").references(() => receiptLinesTable.id),
  lotCode: text("lot_code"),
  expirationDate: date("expiration_date"),
  receivedDate: date("received_date").notNull(),
  quantityReceived: numeric("quantity_received", { precision: 12, scale: 3 }).notNull(),
  quantityAvailable: numeric("quantity_available", { precision: 12, scale: 3 }).notNull(),
  unitCost: numeric("unit_cost", { precision: 12, scale: 4 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const inventoryMovementsTable = pgTable("inventory_movements", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .notNull()
    .references(() => productsTable.id),
  lotId: integer("lot_id").references(() => inventoryLotsTable.id),
  movementType: movementTypeEnum("movement_type").notNull(),
  quantity: numeric("quantity", { precision: 12, scale: 3 }).notNull(),
  unitCost: numeric("unit_cost", { precision: 12, scale: 4 }),
  referenceId: text("reference_id"),
  referenceType: text("reference_type"),
  reason: text("reason"),
  notes: text("notes"),
  userId: integer("user_id").references(() => usersTable.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const inventoryLotsRelations = relations(inventoryLotsTable, ({ one, many }) => ({
  product: one(productsTable, {
    fields: [inventoryLotsTable.productId],
    references: [productsTable.id],
  }),
  supplier: one(suppliersTable, {
    fields: [inventoryLotsTable.supplierId],
    references: [suppliersTable.id],
  }),
  receiptLine: one(receiptLinesTable, {
    fields: [inventoryLotsTable.receiptLineId],
    references: [receiptLinesTable.id],
  }),
  movements: many(inventoryMovementsTable),
}));

export const inventoryMovementsRelations = relations(inventoryMovementsTable, ({ one }) => ({
  product: one(productsTable, {
    fields: [inventoryMovementsTable.productId],
    references: [productsTable.id],
  }),
  lot: one(inventoryLotsTable, {
    fields: [inventoryMovementsTable.lotId],
    references: [inventoryLotsTable.id],
  }),
  user: one(usersTable, {
    fields: [inventoryMovementsTable.userId],
    references: [usersTable.id],
  }),
}));

export const insertInventoryLotSchema = createInsertSchema(inventoryLotsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertInventoryLot = z.infer<typeof insertInventoryLotSchema>;
export type InventoryLot = typeof inventoryLotsTable.$inferSelect;
export type InventoryMovement = typeof inventoryMovementsTable.$inferSelect;
