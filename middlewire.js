import { NextResponse } from "next/server";

export function middleware(req) {
  const path = req.nextUrl.pathname;

  const protectedRoutes = ["/add-course", "/dashboard"];

  const token = req.cookies.get("firebaseAuthToken")?.value;

  const isProtected = protectedRoutes.includes(path);

  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}
