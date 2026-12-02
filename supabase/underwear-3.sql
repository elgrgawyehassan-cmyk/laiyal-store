-- Catalog photos for the first 3 underwear demo products (same tasteful single-piece style).
insert into product_images(product_id,url,is_main,sort) values
('00000000-0000-4000-8000-0000000000d7','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/uw-set.jpg',true,0),
('00000000-0000-4000-8000-0000000000d8','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/uw-nightgown.jpg',true,0),
('00000000-0000-4000-8000-0000000000d9','https://elgrgawyehassan-cmyk.github.io/laiyal-store/assets/demo/uw-robe.jpg',true,0)
on conflict do nothing;
