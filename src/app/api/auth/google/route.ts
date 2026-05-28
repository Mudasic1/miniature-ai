import { NextResponse } from "next/server";

import {
  OAUTH_STATE_COOKIE_NAME,
  oauthStateCookieOptions,
} from "@/lib/auth/cookies";
import { buildGoogleAuthUrl, createOAuthState } from "@/lib/auth/google";

export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const state = createOAuthState();
  const response = NextResponse.redirect(buildGoogleAuthUrl(origin, state));

  response.cookies.set(OAUTH_STATE_COOKIE_NAME, state, oauthStateCookieOptions);

  return response;
}
