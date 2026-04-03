import { db } from "@workspace/db";
import { usersTable, rolesTable, auditLogsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, hashPin } from "../lib/hash";
import type { Request } from "express";

export async function createUser(data: {
  name: string;
  email?: string;
  password?: string;
  pin?: string;
  roleId: number;
}) {
  const passwordHash = data.password
    ? await hashPassword(data.password)
    : undefined;
  const pinHash = data.pin ? await hashPin(data.pin) : undefined;

  const [user] = await db
    .insert(usersTable)
    .values({
      name: data.name,
      email: data.email,
      passwordHash,
      pinHash,
      roleId: data.roleId,
    })
    .returning();

  return user;
}

export async function logAuditEvent(
  userId: number | undefined,
  action: string,
  options?: {
    entityType?: string;
    entityId?: string;
    metadata?: Record<string, unknown>;
    req?: Request;
  }
) {
  await db.insert(auditLogsTable).values({
    userId,
    action,
    entityType: options?.entityType,
    entityId: options?.entityId,
    metadata: options?.metadata,
    ip: options?.req?.ip,
    sessionId: options?.req?.headers["x-session-id"] as string | undefined,
  });
}

export async function getUsersWithRoles() {
  return db.query.usersTable.findMany({
    where: eq(usersTable.active, true),
    with: { role: true },
    columns: {
      passwordHash: false,
      pinHash: false,
    },
  });
}
