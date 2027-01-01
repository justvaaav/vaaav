import { NextResponse } from "next/server";
import { hasSupabaseAdminConfig, supabaseRequest } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function GET() {
  try {
    if (!hasSupabaseAdminConfig()) return NextResponse.json({ products: [], configured: false });
    const products = await supabaseRequest<Array<{
      id: string; product_name: string; variety: string | null; source_location: string;
      quantity: string; unit: string; available_from: string | null; available_until: string | null;
      details: string | null; suppliers: { status: string };
    }>>("supplier_listings?select=id,product_name,variety,source_location,quantity,unit,available_from,available_until,details,suppliers!inner(status)&status=eq.approved&suppliers.status=eq.approved&order=created_at.desc");
    return NextResponse.json({ products, configured: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Available products lookup failed:", error);
    return NextResponse.json({ error: "Product listings are temporarily unavailable." }, { status: 500 });
  }
}
