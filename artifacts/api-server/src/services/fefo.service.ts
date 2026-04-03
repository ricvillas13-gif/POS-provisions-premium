import { db } from "@workspace/db";
import { inventoryLotsTable, saleLineLotAllocationsTable, inventoryMovementsTable } from "@workspace/db/schema";
import { eq, and, gt, asc, isNull, sql } from "drizzle-orm";

export interface FEFOAllocation {
  lotId: number;
  quantity: number;
  unitCostSnapshot: string;
}

/**
 * FEFO Allocation Service
 *
 * Allocation order:
 * 1. By earliest expiration_date (non-null)
 * 2. If expiration_date is null → by oldest received_date (non-perishables)
 *
 * Quantity rule:
 * - Weighable products: quantityNeeded is in kg (source of truth = weight_kg)
 * - Non-weighable products: quantityNeeded is in units (source of truth = quantity)
 */
export async function allocateFefo(
  productId: number,
  quantityNeeded: number
): Promise<FEFOAllocation[]> {
  // Fetch lots with available stock, ordered FEFO
  const lots = await db
    .select()
    .from(inventoryLotsTable)
    .where(
      and(
        eq(inventoryLotsTable.productId, productId),
        gt(inventoryLotsTable.quantityAvailable, "0")
      )
    )
    .orderBy(
      // Lots with expiration_date first (earliest exp date wins)
      // Lots without expiration_date sorted last by received_date
      sql`CASE WHEN ${inventoryLotsTable.expirationDate} IS NULL THEN 1 ELSE 0 END ASC`,
      asc(inventoryLotsTable.expirationDate),
      asc(inventoryLotsTable.receivedDate)
    );

  const allocations: FEFOAllocation[] = [];
  let remaining = quantityNeeded;

  for (const lot of lots) {
    if (remaining <= 0) break;

    const available = parseFloat(lot.quantityAvailable);
    const toTake = Math.min(available, remaining);

    allocations.push({
      lotId: lot.id,
      quantity: toTake,
      unitCostSnapshot: lot.unitCost,
    });

    remaining -= toTake;
  }

  if (remaining > 0.001) {
    throw new Error(
      `Stock insuficiente para producto ${productId}. Falta: ${remaining.toFixed(3)}`
    );
  }

  return allocations;
}

/**
 * Commits FEFO allocations to the database:
 * - Deducts from inventory_lots.quantity_available
 * - Creates inventory_movement rows (type: 'sale')
 * - Creates sale_line_lot_allocation rows
 */
export async function commitFEFOAllocations(
  saleLineId: number,
  productId: number,
  allocations: FEFOAllocation[],
  userId: number,
  saleId: string
): Promise<void> {
  for (const allocation of allocations) {
    // 1. Deduct from lot
    await db
      .update(inventoryLotsTable)
      .set({
        quantityAvailable: sql`${inventoryLotsTable.quantityAvailable} - ${allocation.quantity}`,
      })
      .where(eq(inventoryLotsTable.id, allocation.lotId));

    // 2. Record movement
    await db.insert(inventoryMovementsTable).values({
      productId,
      lotId: allocation.lotId,
      movementType: "sale",
      quantity: String(-Math.abs(allocation.quantity)),
      unitCost: allocation.unitCostSnapshot,
      referenceId: saleId,
      referenceType: "sale",
      userId,
    });

    // 3. Create allocation record
    await db.insert(saleLineLotAllocationsTable).values({
      saleLineId,
      lotId: allocation.lotId,
      quantity: String(allocation.quantity),
      unitCostSnapshot: allocation.unitCostSnapshot,
    });
  }
}

/**
 * Returns a summary of available stock per lot for a product.
 * Used for FEFO warnings and stock alerts in the UI.
 */
export async function getLotStockSummary(productId: number) {
  const lots = await db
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
      asc(inventoryLotsTable.expirationDate)
    );

  return lots;
}
