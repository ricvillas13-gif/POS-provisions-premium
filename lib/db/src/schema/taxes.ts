import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  numeric,
  integer,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const taxTypeEnum = pgEnum("tax_type", ["IVA", "IEPS", "EXEMPT"]);

export const taxCategoriesTable = pgTable("tax_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  active: boolean("active").notNull().default(true),
});

export const taxRatesTable = pgTable("tax_rates", {
  id: serial("id").primaryKey(),
  taxCategoryId: integer("tax_category_id")
    .notNull()
    .references(() => taxCategoriesTable.id),
  taxType: taxTypeEnum("tax_type").notNull(),
  ratePct: numeric("rate_pct", { precision: 8, scale: 4 }).notNull(),
  appliesOnTopOfTaxId: integer("applies_on_top_of_tax_id").references(
    () => taxRatesTable.id
  ),
  validFrom: timestamp("valid_from").notNull(),
  validTo: timestamp("valid_to"),
  active: boolean("active").notNull().default(true),
});

export const taxCategoriesRelations = relations(taxCategoriesTable, ({ many }) => ({
  taxRates: many(taxRatesTable),
}));

export const taxRatesRelations = relations(taxRatesTable, ({ one }) => ({
  taxCategory: one(taxCategoriesTable, {
    fields: [taxRatesTable.taxCategoryId],
    references: [taxCategoriesTable.id],
  }),
}));

export const insertTaxCategorySchema = createInsertSchema(taxCategoriesTable).omit({ id: true });
export type InsertTaxCategory = z.infer<typeof insertTaxCategorySchema>;
export type TaxCategory = typeof taxCategoriesTable.$inferSelect;
export type TaxRate = typeof taxRatesTable.$inferSelect;
