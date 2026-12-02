-- Laiyal: columns the storefront expects (repo schema predates them) + demo catalog.
alter table product_variants add column if not exists color_hex text;
alter table product_variants add column if not exists price numeric(12,2);
alter table product_variants add column if not exists old_price numeric(12,2);
alter table product_images add column if not exists color text;

-- Demo products (AI-generated sample photos; the owner replaces them with real products from the panel).
insert into products(id,slug,sku,name_ar,name_en,desc_ar,desc_en,features_ar,features_en,category_id,price,old_price,status,badges,featured,sold_count) values
('00000000-0000-4000-8000-0000000000d1','burgundy-evening-dress','LY-DR-001','فستان سهرة عنابي','Burgundy Evening Dress','قصّة انسيابية بدرابيه على الخصر وذيل واسع، أكمام طويلة وياقة مقفولة. كريب مطفي لا يكرمش وبطانة كاملة.','Flowing cut with a draped waist and wide hem, long sleeves and a high neckline. Matte crepe that resists wrinkles, fully lined.','كريب مطفي بطانة كاملة
الطول 150 سم (مقاس M)
غسيل لطيف على البارد','Matte crepe, fully lined
Length 150 cm (size M)
Gentle cold wash',(select id from categories where slug='dresses'),1450,1800,'active','{new}',true,24),
('00000000-0000-4000-8000-0000000000d2','embroidered-crepe-abaya','LY-AB-001','عباية كريب مطرزة الأكمام','Embroidered Crepe Abaya','عباية كريب ناعم بقصّة واسعة مريحة وتطريز هادي على الأكمام. قطعة يومية شيك تلبس على كل حاجة.','Soft crepe abaya with a relaxed wide cut and subtle sleeve embroidery. An everyday piece that goes with everything.','كريب ناعم
تطريز على الأكمام
قصّة واسعة مريحة','Soft crepe
Sleeve embroidery
Relaxed wide cut',(select id from categories where slug='abayas'),950,null,'active','{best_seller}',true,57),
('00000000-0000-4000-8000-0000000000d3','satin-blouse-pleated-skirt','LY-BL-001','بلوزة ساتان مع تنورة بليسيه','Satin Blouse with Pleated Skirt','بلوزة ساتان بلمعة هادية مع تنورة بليسيه ثابتة. طقم ناعم ينفع للخروج والمناسبات.','Satin blouse with a soft sheen and a fixed pleated skirt. A soft set for outings and occasions.','ساتان لامع
بليسيه ثابت
خامة مريحة','Shiny satin
Fixed pleats
Comfortable fabric',(select id from categories where slug='blouses'),1025,null,'active','{}',false,12),
('00000000-0000-4000-8000-0000000000d4','pink-chiffon-hijab','LY-HJ-001','طرحة شيفون وردي','Pink Chiffon Hijab','طرحة شيفون خفيفة بحواف مخيطة، ثبات حلو في اللف وملمس ناعم.','Light chiffon hijab with stitched edges, holds well and feels soft.','شيفون خفيف
حواف مخيطة
مقاس 200×75 سم','Light chiffon
Stitched edges
Size 200x75 cm',(select id from categories where slug='hijab'),180,null,'active','{}',false,40),
('00000000-0000-4000-8000-0000000000d5','summer-floral-dress','LY-FL-001','فستان مشجّر صيفي','Summer Floral Dress','فستان مشجّر قطن ناعم بخصر مطاط، خفيف ومريح للنهار والمصيف.','Soft cotton floral dress with an elastic waist, light and comfortable for daytime and holidays.','قطن ناعم
خصر مطاط
مناسب للصيف','Soft cotton
Elastic waist
Summer friendly',(select id from categories where slug='dresses'),690,null,'active','{}',false,18),
('00000000-0000-4000-8000-0000000000d6','cardigan-pants-set','LY-ST-001','طقم كارديجان وبنطلون','Cardigan & Pants Set','طقم تريكو دافئ: كارديجان وبنطلون بقصّة مريحة. خروجة شيك من غير مجهود.','Warm knit set: cardigan and pants in a relaxed cut. An effortless chic outfit.','تريكو دافئ
قماش مريح
قطعتين','Warm knit
Comfortable fabric
Two pieces',(select id from categories where slug='sets'),890,1050,'active','{sale}',true,31)
on conflict (id) do nothing;

insert into product_images(product_id,url,is_main,sort) values
('00000000-0000-4000-8000-0000000000d1','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/dress.jpg',true,0),
('00000000-0000-4000-8000-0000000000d2','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/abaya.jpg',true,0),
('00000000-0000-4000-8000-0000000000d3','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/blouse.jpg',true,0),
('00000000-0000-4000-8000-0000000000d4','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/hijab.jpg',true,0),
('00000000-0000-4000-8000-0000000000d5','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/floral.jpg',true,0),
('00000000-0000-4000-8000-0000000000d6','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/set.jpg',true,0)
on conflict do nothing;

insert into product_variants(product_id,color,color_hex,size) values
('00000000-0000-4000-8000-0000000000d1','عنابي','#6f1328','S'),
('00000000-0000-4000-8000-0000000000d1','عنابي','#6f1328','M'),
('00000000-0000-4000-8000-0000000000d1','عنابي','#6f1328','L'),
('00000000-0000-4000-8000-0000000000d1','عنابي','#6f1328','XL'),
('00000000-0000-4000-8000-0000000000d1','فحمي','#2b2b33','S'),
('00000000-0000-4000-8000-0000000000d1','فحمي','#2b2b33','M'),
('00000000-0000-4000-8000-0000000000d1','فحمي','#2b2b33','L'),
('00000000-0000-4000-8000-0000000000d1','فحمي','#2b2b33','XL'),
('00000000-0000-4000-8000-0000000000d1','بيج','#e9dccb','S'),
('00000000-0000-4000-8000-0000000000d1','بيج','#e9dccb','M'),
('00000000-0000-4000-8000-0000000000d1','بيج','#e9dccb','L'),
('00000000-0000-4000-8000-0000000000d1','بيج','#e9dccb','XL'),
('00000000-0000-4000-8000-0000000000d2','أسود','#1f1f24','S'),
('00000000-0000-4000-8000-0000000000d2','أسود','#1f1f24','M'),
('00000000-0000-4000-8000-0000000000d2','أسود','#1f1f24','L'),
('00000000-0000-4000-8000-0000000000d2','أسود','#1f1f24','XL'),
('00000000-0000-4000-8000-0000000000d2','بني','#4a3b32','S'),
('00000000-0000-4000-8000-0000000000d2','بني','#4a3b32','M'),
('00000000-0000-4000-8000-0000000000d2','بني','#4a3b32','L'),
('00000000-0000-4000-8000-0000000000d2','بني','#4a3b32','XL'),
('00000000-0000-4000-8000-0000000000d2','عنابي','#6f1328','S'),
('00000000-0000-4000-8000-0000000000d2','عنابي','#6f1328','M'),
('00000000-0000-4000-8000-0000000000d2','عنابي','#6f1328','L'),
('00000000-0000-4000-8000-0000000000d2','عنابي','#6f1328','XL'),
('00000000-0000-4000-8000-0000000000d3','وردي','#c98a8a','S'),
('00000000-0000-4000-8000-0000000000d3','وردي','#c98a8a','M'),
('00000000-0000-4000-8000-0000000000d3','وردي','#c98a8a','L'),
('00000000-0000-4000-8000-0000000000d3','وردي','#c98a8a','XL'),
('00000000-0000-4000-8000-0000000000d3','بيج','#e9dccb','S'),
('00000000-0000-4000-8000-0000000000d3','بيج','#e9dccb','M'),
('00000000-0000-4000-8000-0000000000d3','بيج','#e9dccb','L'),
('00000000-0000-4000-8000-0000000000d3','بيج','#e9dccb','XL'),
('00000000-0000-4000-8000-0000000000d3','نعناعي','#8fa38f','S'),
('00000000-0000-4000-8000-0000000000d3','نعناعي','#8fa38f','M'),
('00000000-0000-4000-8000-0000000000d3','نعناعي','#8fa38f','L'),
('00000000-0000-4000-8000-0000000000d3','نعناعي','#8fa38f','XL'),
('00000000-0000-4000-8000-0000000000d4','وردي','#c98a8a','-'),
('00000000-0000-4000-8000-0000000000d4','عنابي','#6f1328','-'),
('00000000-0000-4000-8000-0000000000d4','بيج','#e9dccb','-'),
('00000000-0000-4000-8000-0000000000d4','أسود','#1f1f24','-'),
('00000000-0000-4000-8000-0000000000d5','زيتي','#9bae96','S'),
('00000000-0000-4000-8000-0000000000d5','زيتي','#9bae96','M'),
('00000000-0000-4000-8000-0000000000d5','زيتي','#9bae96','L'),
('00000000-0000-4000-8000-0000000000d5','زيتي','#9bae96','XL'),
('00000000-0000-4000-8000-0000000000d5','وردي','#c98a8a','S'),
('00000000-0000-4000-8000-0000000000d5','وردي','#c98a8a','M'),
('00000000-0000-4000-8000-0000000000d5','وردي','#c98a8a','L'),
('00000000-0000-4000-8000-0000000000d5','وردي','#c98a8a','XL'),
('00000000-0000-4000-8000-0000000000d5','عنابي','#6f1328','S'),
('00000000-0000-4000-8000-0000000000d5','عنابي','#6f1328','M'),
('00000000-0000-4000-8000-0000000000d5','عنابي','#6f1328','L'),
('00000000-0000-4000-8000-0000000000d5','عنابي','#6f1328','XL'),
('00000000-0000-4000-8000-0000000000d6','بيج','#efe6d8','S'),
('00000000-0000-4000-8000-0000000000d6','بيج','#efe6d8','M'),
('00000000-0000-4000-8000-0000000000d6','بيج','#efe6d8','L'),
('00000000-0000-4000-8000-0000000000d6','بيج','#efe6d8','XL'),
('00000000-0000-4000-8000-0000000000d6','كاميل','#c9b391','S'),
('00000000-0000-4000-8000-0000000000d6','كاميل','#c9b391','M'),
('00000000-0000-4000-8000-0000000000d6','كاميل','#c9b391','L'),
('00000000-0000-4000-8000-0000000000d6','كاميل','#c9b391','XL'),
('00000000-0000-4000-8000-0000000000d6','فحمي','#2b2b33','S'),
('00000000-0000-4000-8000-0000000000d6','فحمي','#2b2b33','M'),
('00000000-0000-4000-8000-0000000000d6','فحمي','#2b2b33','L'),
('00000000-0000-4000-8000-0000000000d6','فحمي','#2b2b33','XL')
on conflict (product_id,color,size) do nothing;

insert into stock(variant_id,warehouse_id,qty)
select v.id, (select id from warehouses order by priority limit 1), 6
from product_variants v where v.product_id in ('00000000-0000-4000-8000-0000000000d1','00000000-0000-4000-8000-0000000000d2','00000000-0000-4000-8000-0000000000d3','00000000-0000-4000-8000-0000000000d4','00000000-0000-4000-8000-0000000000d5','00000000-0000-4000-8000-0000000000d6')
on conflict (variant_id,warehouse_id) do nothing;

-- per-color demo photos
insert into product_images(product_id,url,is_main,sort,color) values
('00000000-0000-4000-8000-0000000000d1','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/dress.jpg',false,10,'عنابي'),
('00000000-0000-4000-8000-0000000000d1','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/dress-beige.jpg',false,11,'بيج'),
('00000000-0000-4000-8000-0000000000d1','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/dress-charcoal.jpg',false,12,'فحمي'),
('00000000-0000-4000-8000-0000000000d2','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/abaya.jpg',false,13,'أسود'),
('00000000-0000-4000-8000-0000000000d2','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/abaya-brown.jpg',false,14,'بني'),
('00000000-0000-4000-8000-0000000000d2','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/abaya-burgundy.jpg',false,15,'عنابي'),
('00000000-0000-4000-8000-0000000000d3','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/blouse.jpg',false,16,'وردي'),
('00000000-0000-4000-8000-0000000000d3','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/blouse-beige.jpg',false,17,'بيج'),
('00000000-0000-4000-8000-0000000000d3','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/blouse-mint.jpg',false,18,'نعناعي'),
('00000000-0000-4000-8000-0000000000d4','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/hijab.jpg',false,19,'وردي'),
('00000000-0000-4000-8000-0000000000d4','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/hijab-black.jpg',false,20,'أسود'),
('00000000-0000-4000-8000-0000000000d4','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/hijab-beige.jpg',false,21,'بيج'),
('00000000-0000-4000-8000-0000000000d4','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/hijab-burgundy.jpg',false,22,'عنابي'),
('00000000-0000-4000-8000-0000000000d5','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/floral.jpg',false,23,'زيتي'),
('00000000-0000-4000-8000-0000000000d5','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/floral-burgundy.jpg',false,24,'عنابي'),
('00000000-0000-4000-8000-0000000000d5','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/floral-pink.jpg',false,25,'وردي'),
('00000000-0000-4000-8000-0000000000d6','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/set.jpg',false,26,'بيج'),
('00000000-0000-4000-8000-0000000000d6','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/set-charcoal.jpg',false,27,'فحمي'),
('00000000-0000-4000-8000-0000000000d6','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/colors/set-camel.jpg',false,28,'كاميل')
on conflict do nothing;
