-- More underwear demo products (bras, briefs, bralette set) with tasteful catalog photos.
insert into products(id,slug,sku,name_ar,name_en,desc_ar,desc_en,features_ar,features_en,category_id,price,old_price,status,badges,featured,sold_count) values
('00000000-0000-4000-8000-0000000000da','comfort-cotton-bra','LY-UW-004','حمالة صدر قطن مريحة','Comfort Cotton Bra','منتج تجريبي (Demo) - استبدله بمنتجاتك الحقيقية من لوحة التحكم. حمالة قطن ناعمة بدون سلك داخلي، دعم مريح طول اليوم.','Demo product - replace it with your real products from the admin panel. Soft wireless cotton bra, comfortable all-day support.','قطن ناعم
بدون سلك
حمالات قابلة للتعديل','Soft cotton
Wireless
Adjustable straps',(select id from categories where slug='underwear'),280,null,'active','{}',false,0),
('00000000-0000-4000-8000-0000000000db','cotton-briefs-3pack','LY-UW-005','سروال داخلي قطن (٣ قطع)','Cotton Briefs (3-Pack)','منتج تجريبي (Demo) - استبدله بمنتجاتك الحقيقية من لوحة التحكم. عبوة ٣ قطع سراويل قطنية عالية الخصر، ملمس ناعم وثبات مريح.','Demo product - replace it with your real products from the admin panel. 3-pack of high-waist cotton briefs, soft feel and comfortable fit.','٣ قطع في العبوة
قطن 100%
خصر عالي مريح','3 pieces per pack
100% cotton
Comfortable high waist',(select id from categories where slug='underwear'),220,null,'active','{}',false,0),
('00000000-0000-4000-8000-0000000000dc','lace-bralette-set','LY-UW-006','طقم براليت دانتيل','Lace Bralette Set','منتج تجريبي (Demo) - استبدله بمنتجاتك الحقيقية من لوحة التحكم. طقم براليت دانتيل أنيق مع سروال عالي الخصر بنفس اللون.','Demo product - replace it with your real products from the admin panel. Elegant lace bralette set with matching high-waist bottoms.','دانتيل ناعم
قطعتين بنفس اللون
بطانة مريحة','Soft lace
Two matching pieces
Comfortable lining',(select id from categories where slug='underwear'),480,560,'active','{new}',false,0)
on conflict (id) do nothing;

insert into product_images(product_id,url,is_main,sort) values
('00000000-0000-4000-8000-0000000000da','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/uw-bra.jpg',true,0),
('00000000-0000-4000-8000-0000000000db','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/uw-briefs.jpg',true,0),
('00000000-0000-4000-8000-0000000000dc','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/uw-bralette.jpg',true,0)
on conflict do nothing;

insert into product_variants(product_id,color,color_hex,size) values
('00000000-0000-4000-8000-0000000000da','أسود','#1f1f24','S'),
('00000000-0000-4000-8000-0000000000da','أسود','#1f1f24','M'),
('00000000-0000-4000-8000-0000000000da','أسود','#1f1f24','L'),
('00000000-0000-4000-8000-0000000000da','أسود','#1f1f24','XL'),
('00000000-0000-4000-8000-0000000000da','بيج','#e9dccb','S'),
('00000000-0000-4000-8000-0000000000da','بيج','#e9dccb','M'),
('00000000-0000-4000-8000-0000000000da','بيج','#e9dccb','L'),
('00000000-0000-4000-8000-0000000000da','بيج','#e9dccb','XL'),
('00000000-0000-4000-8000-0000000000da','وردي','#c98a8a','S'),
('00000000-0000-4000-8000-0000000000da','وردي','#c98a8a','M'),
('00000000-0000-4000-8000-0000000000da','وردي','#c98a8a','L'),
('00000000-0000-4000-8000-0000000000da','وردي','#c98a8a','XL'),
('00000000-0000-4000-8000-0000000000da','أبيض','#f5f5f5','S'),
('00000000-0000-4000-8000-0000000000da','أبيض','#f5f5f5','M'),
('00000000-0000-4000-8000-0000000000da','أبيض','#f5f5f5','L'),
('00000000-0000-4000-8000-0000000000da','أبيض','#f5f5f5','XL'),
('00000000-0000-4000-8000-0000000000db','أسود','#1f1f24','S'),
('00000000-0000-4000-8000-0000000000db','أسود','#1f1f24','M'),
('00000000-0000-4000-8000-0000000000db','أسود','#1f1f24','L'),
('00000000-0000-4000-8000-0000000000db','أسود','#1f1f24','XL'),
('00000000-0000-4000-8000-0000000000db','بيج','#e9dccb','S'),
('00000000-0000-4000-8000-0000000000db','بيج','#e9dccb','M'),
('00000000-0000-4000-8000-0000000000db','بيج','#e9dccb','L'),
('00000000-0000-4000-8000-0000000000db','بيج','#e9dccb','XL'),
('00000000-0000-4000-8000-0000000000db','وردي','#c98a8a','S'),
('00000000-0000-4000-8000-0000000000db','وردي','#c98a8a','M'),
('00000000-0000-4000-8000-0000000000db','وردي','#c98a8a','L'),
('00000000-0000-4000-8000-0000000000db','وردي','#c98a8a','XL'),
('00000000-0000-4000-8000-0000000000dc','أسود','#1f1f24','S'),
('00000000-0000-4000-8000-0000000000dc','أسود','#1f1f24','M'),
('00000000-0000-4000-8000-0000000000dc','أسود','#1f1f24','L'),
('00000000-0000-4000-8000-0000000000dc','عنابي','#6f1328','S'),
('00000000-0000-4000-8000-0000000000dc','عنابي','#6f1328','M'),
('00000000-0000-4000-8000-0000000000dc','عنابي','#6f1328','L'),
('00000000-0000-4000-8000-0000000000dc','بيج','#e9dccb','S'),
('00000000-0000-4000-8000-0000000000dc','بيج','#e9dccb','M'),
('00000000-0000-4000-8000-0000000000dc','بيج','#e9dccb','L')
on conflict (product_id,color,size) do nothing;

insert into stock(variant_id,warehouse_id,qty)
select v.id, (select id from warehouses order by priority limit 1), 6
from product_variants v where v.product_id in ('00000000-0000-4000-8000-0000000000da','00000000-0000-4000-8000-0000000000db','00000000-0000-4000-8000-0000000000dc')
on conflict (variant_id,warehouse_id) do nothing;
