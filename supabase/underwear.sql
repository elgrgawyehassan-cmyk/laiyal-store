-- Underwear section: admin-controlled category (visible by default; owner can hide/rename/reorder from the panel)
-- + tasteful image-free demo products (no photos: the storefront shows the store logo as a placeholder).
insert into categories(slug, name_ar, name_en, sort, active)
select 'underwear','ملابس داخلية','Underwear',8,true
where not exists (select 1 from categories where slug='underwear');

insert into products(id,slug,sku,name_ar,name_en,desc_ar,desc_en,features_ar,features_en,category_id,price,old_price,status,badges,featured,sold_count) values
('00000000-0000-4000-8000-0000000000d7','soft-cotton-underwear-set','LY-UW-001','طقم داخلي قطن ناعم','Soft Cotton Underwear Set','منتج تجريبي (Demo) - استبدله بمنتجاتك الحقيقية من لوحة التحكم. طقم قطن 100% ناعم على البشرة، خصر مطاط مريح.','Demo product - replace it with your real products from the admin panel. 100% soft cotton set, comfortable elastic waist.','قطن 100%
خصر مطاط مريح','100% cotton
Comfortable elastic waist',(select id from categories where slug='underwear'),350,null,'active','{}',false,0),
('00000000-0000-4000-8000-0000000000d8','satin-nightgown','LY-UW-002','قميص نوم ساتان','Satin Nightgown','منتج تجريبي (Demo) - استبدله بمنتجاتك الحقيقية من لوحة التحكم. قميص نوم ساتان بلمعة هادية وقصّة مريحة.','Demo product - replace it with your real products from the admin panel. Satin nightgown with a soft sheen and relaxed cut.','ساتان ناعم
قصّة مريحة','Soft satin
Relaxed cut',(select id from categories where slug='underwear'),550,null,'active','{}',false,0),
('00000000-0000-4000-8000-0000000000d9','velvet-home-robe','LY-UW-003','روب بيتي قطيفة','Velvet Home Robe','منتج تجريبي (Demo) - استبدله بمنتجاتك الحقيقية من لوحة التحكم. روب قطيفة دافئ بحزام خصر وجيوب جانبية.','Demo product - replace it with your real products from the admin panel. Warm velvet robe with a waist belt and side pockets.','قطيفة دافئة
حزام خصر
جيوب جانبية','Warm velvet
Waist belt
Side pockets',(select id from categories where slug='underwear'),750,890,'active','{sale}',false,0)
on conflict (id) do nothing;

insert into product_variants(product_id,color,color_hex,size) values
('00000000-0000-4000-8000-0000000000d7','أسود','#1f1f24','S'),
('00000000-0000-4000-8000-0000000000d7','أسود','#1f1f24','M'),
('00000000-0000-4000-8000-0000000000d7','أسود','#1f1f24','L'),
('00000000-0000-4000-8000-0000000000d7','أسود','#1f1f24','XL'),
('00000000-0000-4000-8000-0000000000d7','وردي','#c98a8a','S'),
('00000000-0000-4000-8000-0000000000d7','وردي','#c98a8a','M'),
('00000000-0000-4000-8000-0000000000d7','وردي','#c98a8a','L'),
('00000000-0000-4000-8000-0000000000d7','وردي','#c98a8a','XL'),
('00000000-0000-4000-8000-0000000000d7','بيج','#e9dccb','S'),
('00000000-0000-4000-8000-0000000000d7','بيج','#e9dccb','M'),
('00000000-0000-4000-8000-0000000000d7','بيج','#e9dccb','L'),
('00000000-0000-4000-8000-0000000000d7','بيج','#e9dccb','XL'),
('00000000-0000-4000-8000-0000000000d8','أسود','#1f1f24','S'),
('00000000-0000-4000-8000-0000000000d8','أسود','#1f1f24','M'),
('00000000-0000-4000-8000-0000000000d8','أسود','#1f1f24','L'),
('00000000-0000-4000-8000-0000000000d8','عنابي','#6f1328','S'),
('00000000-0000-4000-8000-0000000000d8','عنابي','#6f1328','M'),
('00000000-0000-4000-8000-0000000000d8','عنابي','#6f1328','L'),
('00000000-0000-4000-8000-0000000000d9','عنابي','#6f1328','M'),
('00000000-0000-4000-8000-0000000000d9','عنابي','#6f1328','L'),
('00000000-0000-4000-8000-0000000000d9','عنابي','#6f1328','XL'),
('00000000-0000-4000-8000-0000000000d9','كاميل','#c9b391','M'),
('00000000-0000-4000-8000-0000000000d9','كاميل','#c9b391','L'),
('00000000-0000-4000-8000-0000000000d9','كاميل','#c9b391','XL')
on conflict (product_id,color,size) do nothing;

insert into stock(variant_id,warehouse_id,qty)
select v.id, (select id from warehouses order by priority limit 1), 6
from product_variants v where v.product_id in ('00000000-0000-4000-8000-0000000000d7','00000000-0000-4000-8000-0000000000d8','00000000-0000-4000-8000-0000000000d9')
on conflict (variant_id,warehouse_id) do nothing;
