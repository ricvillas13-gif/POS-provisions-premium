import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  numeric,
  integer,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { productsTable } from "./products";

export const priceListsTable = pgTable("price_lists", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  currency: text("currency").notNull().default("MXN"),
  isDefault: boolean("is_default").notNull().default(false),
  validFrom: timestamp("valid_from"),
  validTo: timestamp("valid_to"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const productPricesTable = pgTable("product_prices", {
  id: serial("id").primaryKey(),
  priceListId: integer("price_list_id")
    .notNull()
    .references(() => priceListsTable.id),
  productId: integer("product_id")
    .notNull()
    .references(() => productsTable.id),
  unitPrice: numeric("unit_price", { precision: 12, scale: 4 }).notNull(),
  pricePerKg: numeric("price_per_kg", { precision: 12, scale: 4 }),
  pricePer100g: numeric("price_per_100g", { precision: 12, scale: 4 }),
  pricePerGlass: numeric("price_per_glass", { precision: 12, scale: 4 }),
  costPrice: numeric("cost_price", { precision: 12, scale: 4 }),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const priceListsRelations = relations(priceListsTable, ({ many }) => ({
  productPrices: many(productPricesTable),
}));

export const productPricesRelations = relations(productPricesTable, ({ one }) => ({
  priceList: one(priceListsTable, {
    fields: [productPricesTable.priceListId],
    references: [priceListsTable.id],
  }),
  product: one(productsTable, {
    fields: [productPricesTable.productId],
    references: [productsTable.id],
  }),
}));

export const insertProductPriceSchema = createInsertSchema(productPricesTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertProductPrice = z.infer<typeof insertProductPriceSchema>;
export type ProductPrice = typeof productPricesTable.$inferSelect;
export type PriceList = typeof priceListsTable.$inferSelect;
