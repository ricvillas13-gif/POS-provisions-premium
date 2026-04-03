import { db } from "@workspace/db";
import {
  salesTable,
  saleLinesTable,
  paymentsTable,
} from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { allocateFefo, commitFEFOAllocations } from "./fefo.service";

export interface SaleLineInput {
  productId: number;
  productNameSnapshot: string;
  skuSnapshot?: string;
  pluSnapshot?: string;
  unitOfSaleSnapshot: string;
  taxSnapshot: object;
  unitPriceSnapshot: string;
  quantity: string;
  weightKg?: string;
  tareKg?: string;
  cutWasteQty?: string;
  unitPrice: string;
  discountPct?: string;
  lineTotal: string;
  notes?: string;
  isWeighable: boolean;
}

export interface PaymentInput {
  method: "cash" | "card" | "transfer";
  amount: string;
  changeGiven?: string;
  reference?: string;
}

export interface CompleteSaleInput {
  saleId: number;
  userId: number;
  lines: SaleLineInput[];
  payments: PaymentInput[];
  subtotal: string;
  discountAmount: string;
  taxAmount: string;
  total: string;
}

/**
 * completeSale — the core transactional operation.
 *
 * Everything inside this function runs inside a single PostgreSQL transaction:
 *   1. Insert sale_lines (with catalog snapshots)
 *   2. For each line: FEFO allocation (SELECT FOR UPDATE) + inventory deduction
 *   3. Insert payments
 *   4. Mark sale as 'completed'
 *
 * If any step throws, the entire transaction rolls back.
 * No partial inventory deductions, no orphaned sale lines.
 */
export async function completeSale(input: CompleteSaleInput): Promise<void> {
  await db.transaction(async (tx) => {
    // 1. Insert sale lines with snapshots
    const insertedLines: Array<{ id: number; line: SaleLineInput }> = [];

    for (const line of input.lines) {
      const [insertedLine] = await tx
        .insert(saleLinesTable)
        .values({
          saleId: input.saleId,
          productId: line.productId,
          productNameSnapshot: line.productNameSnapshot,
          skuSnapshot: line.skuSnapshot,
          pluSnapshot: line.pluSnapshot,
          unitOfSaleSnapshot: line.unitOfSaleSnapshot,
          taxSnapshot: line.taxSnapshot,
          unitPriceSnapshot: line.unitPriceSnapshot,
          quantity: line.quantity,
          weightKg: line.weightKg,
          tareKg: line.tareKg,
          cutWasteQty: line.cutWasteQty,
          unitPrice: line.unitPrice,
          discountPct: line.discountPct ?? "0",
          lineTotal: line.lineTotal,
          notes: line.notes,
        })
        .returning({ id: saleLinesTable.id });

      insertedLines.push({ id: insertedLine.id, line });
    }

    // 2. FEFO allocation + inventory deduction per line
    for (const { id: saleLineId, line } of insertedLines) {
      // Source of truth for quantity:
      //   weighable → weight_kg (in kg)
      //   non-weighable → quantity (in units)
      const qtyToDeduct = line.isWeighable
        ? parseFloat(line.weightKg ?? line.quantity)
        : parseFloat(line.quantity);

      // allocateFefo acquires SELECT FOR UPDATE lock inside this transaction
      const allocations = await allocateFefo(tx, line.productId, qtyToDeduct);

      await commitFEFOAllocations(
        tx,
        saleLineId,
        line.productId,
        allocations,
        input.userId,
        input.saleId
      );
    }

    // 3. Insert payments (one row per payment method — never "mixed")
    for (const payment of input.payments) {
      await tx.insert(paymentsTable).values({
        saleId: input.saleId,
        method: payment.method,
        amount: payment.amount,
        changeGiven: payment.changeGiven,
        reference: payment.reference,
      });
    }

    // 4. Mark sale as completed with final totals
    await tx
      .update(salesTable)
      .set({
        status: "completed",
        subtotal: input.subtotal,
        discountAmount: input.discountAmount,
        taxAmount: input.taxAmount,
        total: input.total,
        completedAt: new Date(),
      })
      .where(eq(salesTable.id, input.saleId));
  });
}
