import { NextRequest, NextResponse } from "next/server";
import { ACCESS_TOKEN_COOKIE, USER_COOKIE } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const response = NextResponse.redirect(
    new URL("/login?reason=unauthorized", request.url),
  );

  response.cookies.delete(ACCESS_TOKEN_COOKIE);
  response.cookies.delete(USER_COOKIE);

  return response;
}
