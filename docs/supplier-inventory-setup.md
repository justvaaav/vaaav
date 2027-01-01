# VAAAV NATURAL supplier inventory setup

The supplier stock listing and enquiry diversion feature requires a Supabase project and a Meta WhatsApp Cloud API business sender before it can run in production.

## 1. Database

Apply `supabase/migrations/202701010001_supplier_inventory.sql` in the Supabase SQL Editor.

Add these Vercel **server-side** environment variables:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (secret; never prefix with `NEXT_PUBLIC_`)

The service-role key is used only by Next.js server routes. Do not expose it in browser code.

## 2. Meta WhatsApp Cloud API

Add these Vercel server-side environment variables:

- `WHATSAPP_ACCESS_TOKEN` (secret)
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_API_VERSION` (the Graph API version enabled for the Meta app)
- `WHATSAPP_SUPPLIER_TEMPLATE` (approved template name)
- `WHATSAPP_TEMPLATE_LANGUAGE` (for example `en`)

Create and get Meta approval for a utility template with exactly three body parameters, in this order:

1. Enquiry reference
2. Product name
3. Requested quantity

Suggested template text:

> VAAAV NATURAL has received a buyer enquiry for your listed product. Enquiry ID: {{1}}. Product: {{2}}. Requested quantity: {{3}}. Please reply to VAAAV NATURAL with availability and details. Do not contact the buyer directly.

Suppliers must opt in to receive WhatsApp notifications when they submit a stock listing. The form records this consent. Meta may require a template for business-initiated messages outside the customer service window.

## 3. Approve supplier and stock

New suppliers and every new product listing are created with `pending` status. Review the supplier's identity, number, opt-in and stock details before approval.

Example SQL after review:

```sql
update public.suppliers
set status = 'approved'
where id = '<reviewed-supplier-uuid>';

update public.supplier_listings
set status = 'approved'
where id = '<reviewed-listing-uuid>';
```

Only listings belonging to approved suppliers are shown publicly. The consumer API checks the listing ID server-side and reads the linked supplier phone number privately.

## 4. Enquiry flow

1. Supplier submits product, quantity, location, email and WhatsApp number.
2. Listing remains private while pending.
3. VAAAV NATURAL approves the supplier and listing.
4. Consumer selects that exact approved listing and submits an enquiry.
5. The server stores the enquiry and sends a WhatsApp template notification to the supplier linked to that listing.
6. Supplier contact details are never returned by the public listings API.

Supplier replies and forwarding replies to consumers through VAAAV NATURAL email are a separate inbound-email workflow and are not implemented by this stock-notification feature.

## 5. Verification before production

- Apply the SQL migration.
- Configure the five Supabase/WhatsApp environment values above.
- Obtain Meta template approval and verify the business sender.
- Add a test supplier with explicit WhatsApp opt-in.
- Approve the test supplier and listing.
- Submit a test consumer enquiry and verify the WhatsApp message and database notification status.
