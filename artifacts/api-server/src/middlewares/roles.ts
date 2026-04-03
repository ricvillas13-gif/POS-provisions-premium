import { Request, Response, NextFunction } from "express";

export type RoleName =
  | "admin"
  | "cashier"
  | "supervisor"
  | "warehouse"
  | "manager";

export function requireRole(...roles: RoleName[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.auth) {
      res.status(401).json({ error: "No autenticado" });
      return;
    }

    if (!roles.includes(req.auth.roleName as RoleName)) {
      res.status(403).json({
        error: "Acceso denegado",
        required: roles,
        current: req.auth.roleName,
      });
      return;
    }

    next();
  };
}

export function requireAnyRole(...roles: RoleName[]) {
  return requireRole(...roles);
}

export const ROUTE_ROLES = {
  POS: ["cashier", "supervisor", "admin"] as RoleName[],
  BACKOFFICE: ["manager", "admin"] as RoleName[],
  WAREHOUSE: ["warehouse", "supervisor", "manager", "admin"] as RoleName[],
  REPORTS: ["supervisor", "manager", "admin"] as RoleName[],
  ADMIN_ONLY: ["admin"] as RoleName[],
} as const;
