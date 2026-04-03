import { Request, Response, NextFunction } from "express";
import { verifyToken, extractTokenFromHeader, type AuthPayload } from "../lib/jwt";

declare global {
  namespace Express {
    interface Request {
      auth?: AuthPayload;
    }
  }
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      res.status(401).json({ error: "Token requerido" });
      return;
    }

    const payload = await verifyToken(token);
    req.auth = payload;
    next();
  } catch {
    res.status(401).json({ error: "Token inválido o expirado" });
  }
}

export async function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);
    if (token) {
      req.auth = await verifyToken(token);
    }
  } catch {
    // Token invalid — continue without auth
  }
  next();
}
