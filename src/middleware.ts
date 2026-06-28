import { NextRequest, NextResponse } from "next/server";

// No authentication required for this prototype — all routes are public
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
