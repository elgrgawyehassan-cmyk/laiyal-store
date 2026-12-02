-- Laiyal underwear demo section rollback (Dec 3 preview seed)
-- Removes: demo products LY-UW-001..006 (+ images, variants, stock) and the 'underwear' category.
-- Run in the Supabase SQL editor (project bwtsovdsigsrwpvywden) to fully remove the section.
-- To only hide it instead: update categories set active=false where slug='underwear';
delete from product_images where product_id in (select id from products where sku like 'LY-UW-%');
delete from stock where variant_id in (select id from product_variants where product_id in (select id from products where sku like 'LY-UW-%'));
delete from stock_movements where variant_id in (select id from product_variants where product_id in (select id from products where sku like 'LY-UW-%'));
delete from product_variants where product_id in (select id from products where sku like 'LY-UW-%');
delete from products where sku like 'LY-UW-%';
delete from categories where slug='underwear';
