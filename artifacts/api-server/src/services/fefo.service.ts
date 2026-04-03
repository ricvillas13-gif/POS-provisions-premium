import { db } from "@workspace/db";
import {
  inventoryLotsTable,
  saleLineLotAllocationsTable,
  inventoryMovementsTable,
} from "@workspace/db/schema";
import { eq, and, gt, asc, sql } from "drizzle-orm";
import type { PgTransaction } from "drizzle-orm/pg-core";

export interface FEFOAllocation {
  lotId: number;
  quantity: number;
  unitCostSnapshot: string;
}

/**
 * FEFO Allocation Service
 *
 * Allocation order (both rules applied inside the same query):
 *   1. Lots WITH expiration_date → ordered by earliest date first
 *   2. Lots WITHOUT expiration_date (non-perishables) → ordered by oldest received_date
 *
 * Quantity source of truth:
 *   - Weighable products  → caller passes weight_kg
 *   - Non-weighable       → caller passes quantity (units)
 *
 * Concurrency safety:
 *   This function MUST be called inside db.transaction() with SELECT FOR UPDATE.
 *   The tx parameter enforces this — it cannot be called outside a transaction.
 */
export async function allocateFefo(
  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
  productId: number,
  quantityNeeded: number
): Promise<FEFOAllocation[]> {
  // SELECT ... FOR UPDATE locks the matching rows so no other transaction
  // can modify them until this transaction commits or rolls back.
  // This prevents the race condition where two concurrent sales both
  // read the same stock and both believe there is enough inventory.
  const lots = await tx
    .select()
    .from(inventoryLotsTable)
    .where(
      and(
        eq(inventoryLotsTable.productId, productId),
        gt(inventoryLotsTable.quantityAvailable, "0")
      )
    )
    .orderBy(
      sql`CASE WHEN ${inventoryLotsTable.expirationDate} IS NULL THEN 1 ELSE 0 END ASC`,
      asc(inventoryLotsTable.expirationDate),
      asc(inventoryLotsTable.receivedDate)
    )
    .for("update"); // Row-level lock — blocks concurrent reads-for-update

  const allocations: FEFOAllocation[] = [];
  let remaining = quantityNeeded;

  for (const lot of lots) {
    if (remaining <= 0) break;

    const available = parseFloat(lot.quantityAvailable);
    if (available <= 0) continue;

    const toTake = Math.min(available, remaining);

    allocations.push({
      lotId: lot.id,
      quantity: toTake,
      unitCostSnapshot: lot.unitCost,
    });

    remaining = parseFloat((remaining - toTake).toFixed(6));
  }

  if (remaining > 0.001) {
    throw new Error(
      `Stock insuficiente para producto ${productId}. Falta: ${remaining.toFixed(3)}`
    );
  }

  return allocations;
}

/**
 * Commits FEFO allocations within the same transaction:
 *   1. Deducts from inventory_lots.quantity_available
 *   2. Inserts inventory_movement rows (type: 'sale', quantity negative)
 *   3. Inserts sale_line_lot_allocation rows (traceability)
 *
 * All writes happen inside the same tx passed from completeSale().
 * If any step fails, the entire transaction rolls back automatically.
 */
export async function commitFEFOAllocations(
  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
  saleLineId: number,
  productId: number,
  allocations: FEFOAllocation[],
  userId: number,
  saleId: number
): Promise<void> {
  for (const allocation of allocations) {
    // 1. Deduct from lot using atomic SQL expression
    await tx
      .update(inventoryLotsTable)
      .set({
        quantityAvailable: sql`${inventoryLotsTable.quantityAvailable} - ${allocation.quantity}::numeric`,
      })
      .where(eq(inventoryLotsTable.id, allocation.lotId));

    // 2. Record inventory movement (negative quantity = outgoing stock)
    await tx.insert(inventoryMovementsTable).values({
      productId,
      lotId: allocation.lotId,
      movementType: "sale",
      quantity: String(-Math.abs(allocation.quantity)),
      unitCost: allocation.unitCostSnapshot,
      referenceId: String(saleId),
      referenceType: "sale",
      userId,
    });

    // 3. Record lot allocation for cost/margin traceability
    await tx.insert(saleLineLotAllocationsTable).values({
      saleLineId,
      lotId: allocation.lotId,
      quantity: String(allocation.quantity),
      unitCostSnapshot: allocation.unitCostSnapshot,
    });
  }
}

/**
 * Returns available lots for a product, FEFO-ordered.
 * Read-only — no locking needed here (used for UI display only).
 */
export async function getLotStockSummary(productId: number) {
  return db
    .select()
    .from(inventoryLotsTable)
    .where(
      and(
        eq(inventoryLotsTable.productId, productId),
        gt(inventoryLotsTable.quantityAvailable, "0")
      )
    )
    .orderBy(
      sql`CASE WHEN ${inventoryLotsTable.expirationDate} IS NULL THEN 1 ELSE 0 END ASC`,
      asc(inventoryLotsTable.expirationDate),
      asc(inventoryLotsTable.receivedDate)
    );
}
