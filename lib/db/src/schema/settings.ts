import { pgTable, text, jsonb, timestamp, integer } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const settingsTable = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedBy: integer("updated_by").references(() => usersTable.id),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Setting = typeof settingsTable.$inferSelect;

export const DEFAULT_SETTINGS = {
  business_name: "Vinoteca & Fromagerie",
  business_tax_id: "",
  currency: "MXN",
  timezone: "America/Mexico_City",
  fefo_alert_days: { critical: 3, warning: 7, notice: 15 },
  discount_auth_threshold_pct: 10,
  payment_methods_enabled: ["cash", "card", "transfer"],
  age_confirmation_required: true,
  min_age_years: 18,
  low_stock_alert: true,
} as const;
