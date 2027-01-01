import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { hasSupabaseAdminConfig, supabaseRequest } from "@/lib/supabase-admin";

export const runtime = "nodejs";

function value(form: FormData, key: string, max = 500) {
  return String(form.get(key) ?? "").trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    if (!hasSupabaseAdminConfig()) {
      return NextResponse.json({ error: "Supplier inventory is not configured yet. Please contact VAAAV NATURAL." }, { status: 503 });
    }
    const form = await request.formData();
    if (value(form, "_honey", 100)) return NextResponse.json({ ok: true });

    const name = value(form, "name", 120);
    const email = value(form, "email", 254).toLowerCase();
    const phone = value(form, "phone", 30);
    const supplierType = value(form, "supplier_type", 80);
    const product = value(form, "product", 160);
    const variety = value(form, "variety", 160);
    const location = value(form, "location", 240);
    const quantity = value(form, "quantity", 80);
    const unit = value(form, "unit", 30);
    const availableFrom = value(form, "available_from", 10);
    const availableUntil = value(form, "available_until", 10);
    const details = value(form, "details", 2000);
    const whatsappOptIn = value(form, "whatsapp_opt_in", 10) === "yes";

    if (!whatsappOptIn) return NextResponse.json({ error: "Please confirm WhatsApp notification consent to list this product." }, { status: 400 });
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\+?[1-9]\d{7,14}$/.test(phone.replace(/[\s()-]/g, "")) || !product || !location || !quantity || !unit) {
      return NextResponse.json({ error: "Please complete all required fields and enter a valid WhatsApp number with country code." }, { status: 400 });
    }

    const supplierId = randomUUID();
    const listingId = randomUUID();
    const existingSuppliers = await supabaseRequest<Array<{ id: string }>>(`suppliers?select=id&email=eq.${encodeURIComponent(email)}&limit=1`);
    const matchedSupplierId = existingSuppliers[0]?.id || supplierId;
    if (!existingSuppliers[0]) {
      await supabaseRequest("suppliers", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ id: supplierId, name, email, phone, supplier_type: supplierType || "Farmer / Supplier", whatsapp_opt_in: true, status: "pending" }),
      });
    } else {
      await supabaseRequest(`suppliers?id=eq.${encodeURIComponent(matchedSupplierId)}`, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ name, phone, supplier_type: supplierType || "Farmer / Supplier", whatsapp_opt_in: true }),
      });
    }
    await supabaseRequest("supplier_listings", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        id: listingId, supplier_id: matchedSupplierId, product_name: product, variety,
        source_location: location, quantity, unit, available_from: availableFrom || null,
        available_until: availableUntil || null, details, status: "pending",
      }),
    });

    return NextResponse.json({ ok: true, message: "Your product has been submitted to VAAAV NATURAL for review. It will appear to consumers only after approval." });
  } catch (error) {
    console.error("Supplier listing submission failed:", error);
    return NextResponse.json({ error: "We could not save this product right now. Please try again later." }, { status: 500 });
  }
}
