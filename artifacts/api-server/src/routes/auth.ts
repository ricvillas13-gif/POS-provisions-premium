import { Router } from "express";
import { z } from "zod";
import { db } from "@workspace/db";
import { usersTable, rolesTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { signToken } from "../lib/jwt";
import { verifyPassword, verifyPin } from "../lib/hash";
import { requireAuth } from "../middlewares/auth";

const router = Router();

const loginPasswordSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const loginPinSchema = z.object({
  userId: z.number().int().positive(),
  pin: z.string().min(4).max(6),
});

/**
 * POST /api/auth/login
 * Password-based login for backoffice/admin access.
 * Returns a long-lived JWT (8h).
 */
router.post("/auth/login", async (req, res) => {
  const parsed = loginPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Datos inválidos", issues: parsed.error.issues });
    return;
  }

  const { email, password } = parsed.data;

  const user = await db.query.usersTable.findFirst({
    where: eq(usersTable.email, email),
    with: { role: true },
  });

  if (!user || !user.active || !user.passwordHash) {
    res.status(401).json({ error: "Credenciales inválidas" });
    return;
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Credenciales inválidas" });
    return;
  }

  const token = await signToken({
    userId: user.id,
    roleId: user.roleId,
    roleName: user.role.name,
    sessionType: "password",
  });

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role.name,
    },
  });
});

/**
 * POST /api/auth/login-pin
 * PIN-based login for POS touch terminals.
 * Returns a short-lived JWT (4h).
 */
router.post("/auth/login-pin", async (req, res) => {
  const parsed = loginPinSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Datos inválidos", issues: parsed.error.issues });
    return;
  }

  const { userId, pin } = parsed.data;

  const user = await db.query.usersTable.findFirst({
    where: eq(usersTable.id, userId),
    with: { role: true },
  });

  if (!user || !user.active || !user.pinHash) {
    res.status(401).json({ error: "PIN inválido" });
    return;
  }

  const valid = await verifyPin(pin, user.pinHash);
  if (!valid) {
    res.status(401).json({ error: "PIN inválido" });
    return;
  }

  const token = await signToken(
    {
      userId: user.id,
      roleId: user.roleId,
      roleName: user.role.name,
      sessionType: "pin",
    },
    "4h"
  );

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role.name,
    },
  });
});

/**
 * GET /api/auth/me
 * Returns current authenticated user info.
 */
router.get("/auth/me", requireAuth, async (req, res) => {
  const user = await db.query.usersTable.findFirst({
    where: eq(usersTable.id, req.auth!.userId),
    with: { role: true },
  });

  if (!user || !user.active) {
    res.status(401).json({ error: "Usuario no encontrado" });
    return;
  }

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role.name,
    permissions: user.role.permissions,
  });
});

/**
 * POST /api/auth/logout
 * Client-side only — instructs the client to discard the token.
 */
router.post("/auth/logout", requireAuth, (_req, res) => {
  res.json({ message: "Sesión cerrada" });
});

export default router;
