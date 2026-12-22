import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ message: "Session cleared" });

  response.cookies.delete("access_token");
  response.cookies.delete("refresh_token");
  response.cookies.delete("csrf_token");

  return response;
}
