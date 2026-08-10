import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const response = NextResponse.json({ success: true });
  const cookieStore = await cookies(); // 👈 await here too
  cookieStore.delete("admin_auth");

  return response;
}
