import { SignJWT, jwtVerify, type JWTPayload } from "jose";

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET must be set");
}

const secret = new TextEncoder().encode(process.env.SESSION_SECRET);

export interface AuthPayload extends JWTPayload {
  userId: number;
  roleId: number;
  roleName: string;
  sessionType: "password" | "pin";
}

export async function signToken(
  payload: Omit<AuthPayload, "iat" | "exp">,
  expiresIn: string = "8h"
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(secret);
}

export async function verifyToken(token: string): Promise<AuthPayload> {
  const { payload } = await jwtVerify(token, secret);
  return payload as AuthPayload;
}

export function extractTokenFromHeader(
  authHeader: string | undefined
): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  return authHeader.slice(7);
}
