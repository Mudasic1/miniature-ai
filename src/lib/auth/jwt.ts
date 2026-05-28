import jwt, { type JwtPayload } from "jsonwebtoken";

import { requireEnv } from "@/lib/env";

const ISSUER = "mini-jira-ai";
const AUDIENCE = "mini-jira-ai-web";

export type SessionPayload = {
  userId: string;
  email: string;
};

type TokenPayload = JwtPayload & SessionPayload;

export function signSessionToken(payload: SessionPayload): string {
  return jwt.sign(payload, requireEnv("JWT_SECRET"), {
    expiresIn: "7d",
    issuer: ISSUER,
    audience: AUDIENCE,
  });
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const payload = jwt.verify(token, requireEnv("JWT_SECRET"), {
      issuer: ISSUER,
      audience: AUDIENCE,
    }) as TokenPayload;

    if (!payload.userId || !payload.email) {
      return null;
    }

    return {
      userId: payload.userId,
      email: payload.email,
    };
  } catch {
    return null;
  }
}
