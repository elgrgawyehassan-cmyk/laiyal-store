# Laiyal | ليال

Egyptian women's fashion store: static storefront on GitHub Pages + Supabase backend.

- Storefront: root `*.html` + `css/` + `js/` (Arabic RTL default, English toggle, day/night).
- Admin panel: `admin/` (products, orders, categories, sections, nav, colors, coupons, shipping, staff, AI assistant, chat transcripts).
- Database: `supabase/schema.sql` then the small `*.sql` patches, then `supabase/laiyal-setup.sql` (extra columns + demo products).
- Edge functions: `supabase/functions/` (support-chat, ai-agent, admin-users) - deploy on Supabase, set the `GEMINI_API_KEY` secret.
- Public config only in `js/config.js` (anon key is safe; RLS protects the data). Never commit service keys.

Demo products and their photos are AI-generated samples so the owner can see the design; replace them with real products from the admin panel.

Designed by Eng. Hassan Elgrgawye
