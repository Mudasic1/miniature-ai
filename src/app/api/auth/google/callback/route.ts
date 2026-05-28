import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  OAUTH_STATE_COOKIE_NAME,
  oauthStateCookieOptions,
  setAuthCookie,
} from "@/lib/auth/cookies";
import { exchangeGoogleCode, fetchGoogleProfile } from "@/lib/auth/google";
import { signSessionToken } from "@/lib/auth/jwt";
import { normalizeEmail } from "@/lib/auth/validation";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/models/User";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const origin = url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const storedState = request.cookies.get(OAUTH_STATE_COOKIE_NAME)?.value;

  if (!code || !state || !storedState || state !== storedState) {
    return redirectWithError(request.url, "Google sign-in could not be verified.");
  }

  try {
    const accessToken = await exchangeGoogleCode(code, origin);
    const profile = await fetchGoogleProfile(accessToken);

    await connectToDatabase();

    const email = normalizeEmail(profile.email);
    const user =
      (await UserModel.findOne({ email })) ??
      (await UserModel.create({
        name: profile.name,
        email,
        provider: "google",
        googleId: profile.sub,
        avatarUrl: profile.picture ?? null,
        emailVerified: profile.email_verified,
      }));

    user.name = user.name || profile.name;
    user.googleId = user.googleId ?? profile.sub;
    user.avatarUrl = profile.picture ?? user.avatarUrl;
    user.emailVerified = user.emailVerified || profile.email_verified;
    user.lastLoginAt = new Date();
    await user.save();

    const response = NextResponse.redirect(new URL("/dashboard", request.url));
    response.cookies.set(OAUTH_STATE_COOKIE_NAME, "", {
      ...oauthStateCookieOptions,
      maxAge: 0,
    });
    setAuthCookie(
      response,
      signSessionToken({ userId: String(user._id), email: user.email }),
    );

    return response;
  } catch {
    return redirectWithError(request.url, "Google sign-in failed. Try again.");
  }
}

function redirectWithError(requestUrl: string, message: string) {
  const response = NextResponse.redirect(
    new URL(`/login?error=${encodeURIComponent(message)}`, requestUrl),
  );
  response.cookies.set(OAUTH_STATE_COOKIE_NAME, "", {
    ...oauthStateCookieOptions,
    maxAge: 0,
  });
  return response;
}
