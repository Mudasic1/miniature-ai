import { cookies } from "next/headers";

import { AUTH_COOKIE_NAME } from "@/lib/auth/cookies";
import { verifySessionToken } from "@/lib/auth/jwt";
import { connectToDatabase } from "@/lib/db";
import { toPublicUser, UserModel, type PublicUser } from "@/models/User";

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const payload = verifySessionToken(token);

  if (!payload) {
    return null;
  }

  await connectToDatabase();
  const user = await UserModel.findById(payload.userId);

  if (!user) {
    return null;
  }

  return toPublicUser(user);
}
