import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
export { default } from "next-auth/middleware";

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });

  if (
    token &&
    (request.nextUrl.pathname === "/login" ||
      request.nextUrl.pathname === "/sign-up")
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }


}

export const config = {
  matcher: [
    "/login",
    "/sign-up",
    "/profile/:path*",
    "/settings/:path*",
    "/dashboard/:path*",
    "/api/auth/:path*",
  ],
};
