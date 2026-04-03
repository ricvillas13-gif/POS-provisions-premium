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
import { taxCategoriesTable } from "./taxes";

export const unitOfSaleEnum = pgEnum("unit_of_sale", [
  "kg",
  "gram",
  "piece",
  "bottle",
  "glass",
]);

export const productCategoriesTable = pgTable("product_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  parentId: integer("parent_id"),
  sortOrder: integer("sort_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  sku: text("sku").unique(),
  plu: text("plu").unique(),
  barcode: text("barcode").unique(),
  name: text("name").notNull(),
  nameSupplier: text("name_supplier"),
  categoryId: integer("category_id").references(() => productCategoriesTable.id),
  taxCategoryId: integer("tax_category_id")
    .notNull()
    .references(() => taxCategoriesTable.id),
  unitOfSale: unitOfSaleEnum("unit_of_sale").notNull(),
  isWeighable: boolean("is_weighable").notNull().default(false),
  minimumStock: numeric("minimum_stock", { precision: 12, scale: 3 })
    .notNull()
    .default("0"),
  imageUrl: text("image_url"),
  visibleOnline: boolean("visible_online").notNull().default(false),
  active: boolean("active").notNull().default(true),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const productWineAttrsTable = pgTable("product_wine_attrs", {
  productId: integer("product_id")
    .primaryKey()
    .references(() => productsTable.id),
  winery: text("winery"),
  country: text("country"),
  region: text("region"),
  denomination: text("denomination"),
  vintageYear: text("vintage_year"),
  varietal: text("varietal"),
  wineType: text("wine_type"),
  abvPct: numeric("abv_pct", { precision: 5, scale: 2 }),
  contentMl: integer("content_ml"),
  servingTemp: text("serving_temp"),
  tastingNotes: text("tasting_notes"),
  pairingNotes: text("pairing_notes"),
});

export const productCheeseAttrsTable = pgTable("product_cheese_attrs", {
  productId: integer("product_id")
    .primaryKey()
    .references(() => productsTable.id),
  origin: text("origin"),
  milkType: text("milk_type"),
  rindType: text("rind_type"),
  maturation: text("maturation"),
  cheeseFamily: text("cheese_family"),
  storageConditions: text("storage_conditions"),
});

export const productCharcuterieAttrsTable = pgTable("product_charcuterie_attrs", {
  productId: integer("product_id")
    .primaryKey()
    .references(() => productsTable.id),
  origin: text("origin"),
  ingredients: text("ingredients"),
  allergens: text("allergens"),
  storageConditions: text("storage_conditions"),
});

export const productMenuAttrsTable = pgTable("product_menu_attrs", {
  productId: integer("product_id")
    .primaryKey()
    .references(() => productsTable.id),
  description: text("description"),
  visibleIngredients: text("visible_ingredients"),
  availabilityMode: text("availability_mode").notNull().default("always"),
  recipeId: integer("recipe_id"),
});

export const productCategoriesRelations = relations(productCategoriesTable, ({ many, one }) => ({
  products: many(productsTable),
  parent: one(productCategoriesTable, {
    fields: [productCategoriesTable.parentId],
    references: [productCategoriesTable.id],
  }),
  children: many(productCategoriesTable),
}));

export const productsRelations = relations(productsTable, ({ one }) => ({
  category: one(productCategoriesTable, {
    fields: [productsTable.categoryId],
    references: [productCategoriesTable.id],
  }),
  taxCategory: one(taxCategoriesTable, {
    fields: [productsTable.taxCategoryId],
    references: [taxCategoriesTable.id],
  }),
  wineAttrs: one(productWineAttrsTable, {
    fields: [productsTable.id],
    references: [productWineAttrsTable.productId],
  }),
  cheeseAttrs: one(productCheeseAttrsTable, {
    fields: [productsTable.id],
    references: [productCheeseAttrsTable.productId],
  }),
  charcuterieAttrs: one(productCharcuterieAttrsTable, {
    fields: [productsTable.id],
    references: [productCharcuterieAttrsTable.productId],
  }),
  menuAttrs: one(productMenuAttrsTable, {
    fields: [productsTable.id],
    references: [productMenuAttrsTable.productId],
  }),
}));

export const insertProductSchema = createInsertSchema(productsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;
export type ProductCategory = typeof productCategoriesTable.$inferSelect;
