import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { hasSupabaseAdminConfig, supabaseRequest } from "@/lib/supabase-admin";

export const runtime = "nodejs";

function clean(value: unknown, max = 1000) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

async function notifySupplier(phone: string, product: string, enquiryId: string, quantity: string) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName = process.env.WHATSAPP_SUPPLIER_TEMPLATE;
  const version = process.env.WHATSAPP_API_VERSION;
  if (!token || !phoneNumberId || !templateName || !version) throw new Error("WhatsApp Cloud API is not configured.");

  const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: phone.replace(/\D/g, ""),
      type: "template",
      template: {
        name: templateName,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en" },
        components: [{
          type: "body",
          parameters: [
            { type: "text", text: enquiryId.slice(0, 12) },
            { type: "text", text: product.slice(0, 100) },
            { type: "text", text: quantity.slice(0, 80) },
          ],
        }],
      },
    }),
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok) throw new Error(`WhatsApp API rejected notification: ${JSON.stringify(result).slice(0, 500)}`);
}

export async function POST(request: Request) {
  try {
    if (!hasSupabaseAdminConfig()) return NextResponse.json({ error: "Product enquiry service is not configured yet." }, { status: 503 });
    const body = await request.json();
    const listingId = clean(body.listingId, 80);
    const consumerName = clean(body.name, 120);
    const consumerEmail = clean(body.email, 254).toLowerCase();
    const quantity = clean(body.quantity, 100);
    const message = clean(body.message, 2000);
    if (!listingId || !consumerName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(consumerEmail)) {
      return NextResponse.json({ error: "Please provide your name and a valid email address." }, { status: 400 });
    }

    const rows = await supabaseRequest<Array<{
      id: string; product_name: string; quantity: string; unit: string; supplier_id: string;
      suppliers: { phone: string; whatsapp_opt_in: boolean; status: string } | { phone: string; whatsapp_opt_in: boolean; status: string }[];
    }>>(`supplier_listings?select=id,product_name,quantity,unit,supplier_id,suppliers!inner(phone,whatsapp_opt_in,status)&id=eq.${encodeURIComponent(listingId)}&status=eq.approved&suppliers.status=eq.approved&suppliers.whatsapp_opt_in=eq.true&limit=1`);
    const listing = rows[0];
    if (!listing) return NextResponse.json({ error: "This product is no longer available. Please refresh the listings." }, { status: 404 });

    const enquiryId = randomUUID();
    await supabaseRequest("product_enquiries", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        id: enquiryId, listing_id: listing.id, supplier_id: listing.supplier_id,
        consumer_name: consumerName, consumer_email: consumerEmail,
        requested_quantity: quantity, message, status: "received", notification_status: "pending",
      }),
    });

    const supplier = Array.isArray(listing.suppliers) ? listing.suppliers[0] : listing.suppliers;
    if (!supplier?.phone || !supplier.whatsapp_opt_in || supplier.status !== "approved") {
      return NextResponse.json({ ok: true, enquiryId, message: "Your enquiry has reached VAAAV NATURAL. The supplier contact needs verification before notification." });
    }
    try {
      await notifySupplier(supplier.phone, listing.product_name, enquiryId, quantity || `${listing.quantity} ${listing.unit} listed`);
      await supabaseRequest(`product_enquiries?id=eq.${encodeURIComponent(enquiryId)}`, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ notification_status: "sent" }),
      });
      return NextResponse.json({ ok: true, enquiryId, message: "Your enquiry has been sent to VAAAV NATURAL. The listed supplier has been notified." });
    } catch (notifyError) {
      console.error("Supplier WhatsApp notification failed:", notifyError);
      await supabaseRequest(`product_enquiries?id=eq.${encodeURIComponent(enquiryId)}`, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ notification_status: "failed" }),
      });
      return NextResponse.json({ ok: true, enquiryId, message: "Your enquiry has reached VAAAV NATURAL. Supplier notification is pending; our team will follow up." });
    }
  } catch (error) {
    console.error("Product enquiry failed:", error);
    return NextResponse.json({ error: "We could not submit your enquiry right now. Please try again later." }, { status: 500 });
  }
}
