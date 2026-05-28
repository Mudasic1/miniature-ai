import { NextResponse } from "next/server";

import { setAuthCookie } from "@/lib/auth/cookies";
import { signSessionToken } from "@/lib/auth/jwt";
import { verifyPassword } from "@/lib/auth/password";
import { parseLoginInput } from "@/lib/auth/validation";
import { connectToDatabase } from "@/lib/db";
import { toPublicUser, UserModel } from "@/models/User";

export async function POST(request: Request) {
  const input = parseLoginInput(await request.json().catch(() => null));

  if ("error" in input) {
    return NextResponse.json({ error: input.error }, { status: 400 });
  }

  await connectToDatabase();

  const user = await UserModel.findOne({ email: input.email }).select("+passwordHash");

  if (!user || !user.passwordHash) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const passwordMatches = await verifyPassword(input.password, user.passwordHash);

  if (!passwordMatches) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  user.lastLoginAt = new Date();
  await user.save();

  const response = NextResponse.json({ user: toPublicUser(user) });
  setAuthCookie(
    response,
    signSessionToken({ userId: String(user._id), email: user.email }),
  );

  return response;
}
