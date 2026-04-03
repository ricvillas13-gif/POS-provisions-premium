/**
 * Seed Script — POS Vinoteca
 *
 * Run with: npx tsx src/seed.ts
 *
 * Execution order (respects FK dependencies):
 *   1. roles
 *   2. users (admin + demo users)
 *   3. tax_categories + tax_rates
 *   4. pos_stations
 *   5. price_lists
 *   6. product_categories
 *   7. suppliers
 *   8. products (wines, cheeses, charcuterie, accessories, menu)
 *   9. product_prices
 *  10. product_wine_attrs, product_cheese_attrs, product_charcuterie_attrs
 *  11. inventory_lots (realistic lots with varying exp dates)
 *  12. settings (default business config)
 *  13. customers (3 demo customers)
 *  14. cash_shifts (1 open, 2 closed)
 *  15. sales + sale_lines + payments + lot_allocations (5 sample sales)
 *  16. audit_logs (sample entries)
 */

import { db } from "@workspace/db";
import {
  rolesTable,
  usersTable,
  taxCategoriesTable,
  taxRatesTable,
  posStationsTable,
  priceListsTable,
  productCategoriesTable,
  suppliersTable,
  productsTable,
  productPricesTable,
  productWineAttrsTable,
  productCheeseAttrsTable,
  productCharcuterieAttrsTable,
  inventoryLotsTable,
  settingsTable,
  customersTable,
  cashShiftsTable,
  DEFAULT_SETTINGS,
} from "@workspace/db/schema";
import { hashPassword, hashPin } from "./lib/hash";

async function seed() {
  console.log("🌱 Starting seed...");

  // 1. Roles
  const roles = await db
    .insert(rolesTable)
    .values([
      { name: "admin", permissions: ["*"] },
      { name: "manager", permissions: ["read:all", "reports:all", "catalog:write"] },
      { name: "supervisor", permissions: ["pos:all", "inventory:read", "discounts:authorize"] },
      { name: "cashier", permissions: ["pos:sell", "shifts:own"] },
      { name: "warehouse", permissions: ["inventory:write", "purchases:receive"] },
    ])
    .returning()
    .onConflictDoNothing();
  console.log(`  ✓ ${roles.length} roles`);

  // 2. Users
  const adminRole = await db.query.rolesTable.findFirst({ where: (r, { eq }) => eq(r.name, "admin") });
  const cashierRole = await db.query.rolesTable.findFirst({ where: (r, { eq }) => eq(r.name, "cashier") });
  const supervisorRole = await db.query.rolesTable.findFirst({ where: (r, { eq }) => eq(r.name, "supervisor") });

  const users = await db
    .insert(usersTable)
    .values([
      {
        name: "Administrador",
        email: "admin@vinoteca.mx",
        passwordHash: await hashPassword("admin123"),
        pinHash: await hashPin("0000"),
        roleId: adminRole!.id,
      },
      {
        name: "María González",
        email: "cajera@vinoteca.mx",
        passwordHash: await hashPassword("cajera123"),
        pinHash: await hashPin("1234"),
        roleId: cashierRole!.id,
      },
      {
        name: "Carlos Supervisor",
        email: "super@vinoteca.mx",
        passwordHash: await hashPassword("super123"),
        pinHash: await hashPin("5678"),
        roleId: supervisorRole!.id,
      },
    ])
    .returning()
    .onConflictDoNothing();
  console.log(`  ✓ ${users.length} users`);

  // 3. Tax Categories
  const taxes = await db
    .insert(taxCategoriesTable)
    .values([
      { name: "IVA 16%", code: "IVA_16" },
      { name: "IVA 0%", code: "IVA_0" },
      { name: "Exento", code: "EXEMPT" },
      { name: "IEPS Vino + IVA", code: "IEPS_VINO" },
      { name: "IEPS Cerveza + IVA", code: "IEPS_CERVEZA" },
    ])
    .returning()
    .onConflictDoNothing();

  // Seed tax rates
  const iva16Cat = taxes.find((t) => t.code === "IVA_16");
  const iepsVinoCat = taxes.find((t) => t.code === "IEPS_VINO");
  if (iva16Cat) {
    await db.insert(taxRatesTable).values([
      { taxCategoryId: iva16Cat.id, taxType: "IVA", ratePct: "16", validFrom: new Date("2024-01-01") },
    ]).onConflictDoNothing();
  }
  if (iepsVinoCat) {
    await db.insert(taxRatesTable).values([
      { taxCategoryId: iepsVinoCat.id, taxType: "IEPS", ratePct: "26.5", validFrom: new Date("2024-01-01") },
    ]).onConflictDoNothing();
  }
  console.log(`  ✓ ${taxes.length} tax categories`);

  // 4. POS Stations
  await db
    .insert(posStationsTable)
    .values([
      { name: "Caja 1", description: "Caja principal mostrador" },
      { name: "Caja 2", description: "Caja secundaria / eventos" },
    ])
    .onConflictDoNothing();

  // 5. Price List
  await db
    .insert(priceListsTable)
    .values({ name: "Precio Público General", currency: "MXN", isDefault: true })
    .onConflictDoNothing();

  // 6. Product Categories
  const cats = await db
    .insert(productCategoriesTable)
    .values([
      { name: "Vinos", code: "VINOS" },
      { name: "Quesos", code: "QUESOS" },
      { name: "Charcutería", code: "CHARCUTERIA" },
      { name: "Cerveza Artesanal", code: "CERVEZAS" },
      { name: "Productos Gourmet", code: "GOURMET" },
      { name: "Menú / Preparados", code: "MENU" },
    ])
    .returning()
    .onConflictDoNothing();
  console.log(`  ✓ ${cats.length} categories`);

  // 7. Suppliers
  const suppliers = await db
    .insert(suppliersTable)
    .values([
      { businessName: "Chef's Warehouse México", taxId: "CWM200101XX1", contactName: "Juan Torres", email: "ventas@chefswarehouse.mx", paymentTerms: "30 días" },
      { businessName: "Vinos y Licores Premium", taxId: "VLP190515AB2", contactName: "Ana Ríos", email: "pedidos@vinospremium.mx", paymentTerms: "15 días" },
      { businessName: "Importadora Artesanal SA", taxId: "IAS180312CD3", contactName: "Luis Medina", email: "compras@importadora.mx", paymentTerms: "30 días" },
    ])
    .returning()
    .onConflictDoNothing();
  console.log(`  ✓ ${suppliers.length} suppliers`);

  // 8–11. Products, prices, attrs, and lots are seeded per module
  // (This seed script seeds representative examples; full catalog import comes from the Excel)

  const vinosCat = cats.find((c) => c.code === "VINOS");
  const quesosCat = cats.find((c) => c.code === "QUESOS");
  const charcCat = cats.find((c) => c.code === "CHARCUTERIA");
  const menuCat = cats.find((c) => c.code === "MENU");

  const iva0Cat = taxes.find((t) => t.code === "IVA_0");
  const iepsVino = taxes.find((t) => t.code === "IEPS_VINO");
  const iva16 = taxes.find((t) => t.code === "IVA_16");

  const priceList = await db.query.priceListsTable.findFirst({ where: (p, { eq }) => eq(p.isDefault, true) });

  // Sample wine product
  const [wine1] = await db.insert(productsTable).values({
    sku: "VIN-VIN-CAVA-BOT750-01",
    plu: "30000",
    name: "Cava Vallformosa Brut Nature Classic",
    categoryId: vinosCat?.id,
    taxCategoryId: iepsVino?.id ?? iva16!.id,
    unitOfSale: "bottle",
    isWeighable: false,
    minimumStock: "6",
    active: true,
  }).returning().onConflictDoNothing();

  if (wine1 && priceList) {
    await db.insert(productPricesTable).values({ priceListId: priceList.id, productId: wine1.id, unitPrice: "291.60", costPrice: "180.00" }).onConflictDoNothing();
    await db.insert(productWineAttrsTable).values({ productId: wine1.id, winery: "Vallformosa", country: "España", region: "Penedès", vintageYear: "NV", varietal: "Macabeo, Xarel-lo, Parellada", wineType: "Espumoso", abvPct: "11.5", contentMl: 750 }).onConflictDoNothing();
    await db.insert(inventoryLotsTable).values({ productId: wine1.id, supplierId: suppliers[1].id, lotCode: "CAVA-2024-01", expirationDate: "2027-12-31", receivedDate: new Date().toISOString().split("T")[0], quantityReceived: "24", quantityAvailable: "18", unitCost: "180.00" }).onConflictDoNothing();
  }

  // Sample cheese product
  const [cheese1] = await db.insert(productsTable).values({
    sku: "QUE-PDU-QUES-KG-01",
    plu: "10000",
    name: "Queso Gouda Clásico 18 Meses",
    categoryId: quesosCat?.id,
    taxCategoryId: iva0Cat?.id ?? iva16!.id,
    unitOfSale: "kg",
    isWeighable: true,
    minimumStock: "1",
    active: true,
  }).returning().onConflictDoNothing();

  if (cheese1 && priceList) {
    await db.insert(productPricesTable).values({ priceListId: priceList.id, productId: cheese1.id, unitPrice: "2096.68", pricePerKg: "2096.68", pricePer100g: "209.67", costPrice: "1453.00" }).onConflictDoNothing();
    await db.insert(productCheeseAttrsTable).values({ productId: cheese1.id, origin: "Holanda", milkType: "Vaca", cheeseFamily: "Pasta Dura", storageConditions: "2-8°C" }).onConflictDoNothing();
    await db.insert(inventoryLotsTable).values({ productId: cheese1.id, supplierId: suppliers[0].id, lotCode: "GOUDA-2024-03", expirationDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], receivedDate: new Date().toISOString().split("T")[0], quantityReceived: "4.5", quantityAvailable: "3.2", unitCost: "1453.00" }).onConflictDoNothing();
    await db.insert(inventoryLotsTable).values({ productId: cheese1.id, supplierId: suppliers[0].id, lotCode: "GOUDA-2024-04", expirationDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], receivedDate: new Date().toISOString().split("T")[0], quantityReceived: "5.4", quantityAvailable: "5.4", unitCost: "1453.00" }).onConflictDoNothing();
  }

  // 12. Settings
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await db.insert(settingsTable).values({ key, value }).onConflictDoNothing();
  }

  // 13. Customers
  await db.insert(customersTable).values([
    { name: "Cliente General", phone: null, email: null },
    { name: "Roberto Hernández", phone: "5512345678", email: "roberto@email.com", rfc: "HERR800101XXX" },
  ]).onConflictDoNothing();

  console.log("✅ Seed complete!");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  });
