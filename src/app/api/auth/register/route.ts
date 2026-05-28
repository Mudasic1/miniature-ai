import { NextResponse } from "next/server";

import { setAuthCookie } from "@/lib/auth/cookies";
import { signSessionToken } from "@/lib/auth/jwt";
import { hashPassword, validatePassword } from "@/lib/auth/password";
import { parseRegisterInput } from "@/lib/auth/validation";
import { connectToDatabase } from "@/lib/db";
import { toPublicUser, UserModel } from "@/models/User";

export async function POST(request: Request) {
  const input = parseRegisterInput(await request.json().catch(() => null));

  if ("error" in input) {
    return NextResponse.json({ error: input.error }, { status: 400 });
  }

  const passwordError = validatePassword(input.password);

  if (passwordError) {
    return NextResponse.json({ error: passwordError }, { status: 400 });
  }

  await connectToDatabase();

  const existingUser = await UserModel.findOne({ email: input.email });

  if (existingUser) {
    return NextResponse.json(
      { error: "An account already exists for this email." },
      { status: 409 },
    );
  }

  const user = await UserModel.create({
    name: input.name,
    email: input.email,
    passwordHash: await hashPassword(input.password),
    provider: "credentials",
    emailVerified: false,
    lastLoginAt: new Date(),
  });

  const response = NextResponse.json({ user: toPublicUser(user) }, { status: 201 });
  setAuthCookie(
    response,
    signSessionToken({ userId: String(user._id), email: user.email }),
  );

  return response;
}
