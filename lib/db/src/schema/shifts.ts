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
import { usersTable } from "./users";

export const shiftStatusEnum = pgEnum("shift_status", ["open", "closed"]);

export const posStationsTable = pgTable("pos_stations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const cashShiftsTable = pgTable("cash_shifts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id),
  posStationId: integer("pos_station_id")
    .notNull()
    .references(() => posStationsTable.id),
  status: shiftStatusEnum("status").notNull().default("open"),
  openingAmount: numeric("opening_amount", { precision: 12, scale: 2 }).notNull(),
  declaredCash: numeric("declared_cash", { precision: 12, scale: 2 }),
  totalCash: numeric("total_cash", { precision: 12, scale: 2 }),
  totalCard: numeric("total_card", { precision: 12, scale: 2 }),
  totalTransfer: numeric("total_transfer", { precision: 12, scale: 2 }),
  difference: numeric("difference", { precision: 12, scale: 2 }),
  openedAt: timestamp("opened_at").notNull().defaultNow(),
  closedAt: timestamp("closed_at"),
  comments: text("comments"),
});

export const posStationsRelations = relations(posStationsTable, ({ many }) => ({
  shifts: many(cashShiftsTable),
}));

export const cashShiftsRelations = relations(cashShiftsTable, ({ one }) => ({
  user: one(usersTable, { fields: [cashShiftsTable.userId], references: [usersTable.id] }),
  posStation: one(posStationsTable, {
    fields: [cashShiftsTable.posStationId],
    references: [posStationsTable.id],
  }),
}));

export const insertCashShiftSchema = createInsertSchema(cashShiftsTable).omit({
  id: true,
  openedAt: true,
  closedAt: true,
});
export type InsertCashShift = z.infer<typeof insertCashShiftSchema>;
export type CashShift = typeof cashShiftsTable.$inferSelect;
export type PosStation = typeof posStationsTable.$inferSelect;
