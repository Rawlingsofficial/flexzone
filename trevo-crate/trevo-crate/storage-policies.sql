-- Trevo Crate — Storage RLS policies
-- Run in the Supabase SQL editor once, after schema.sql, on a fresh project.
-- Buckets themselves (product-images, manifests, blog-images) are created
-- programmatically as public buckets — this just governs writes.

create policy "public read product-images" on storage.objects
  for select using (bucket_id = 'product-images');
create policy "admin write product-images" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());
create policy "admin update product-images" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin());
create policy "admin delete product-images" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());

create policy "public read manifests" on storage.objects
  for select using (bucket_id = 'manifests');
create policy "admin write manifests" on storage.objects
  for insert with check (bucket_id = 'manifests' and public.is_admin());
create policy "admin update manifests" on storage.objects
  for update using (bucket_id = 'manifests' and public.is_admin());
create policy "admin delete manifests" on storage.objects
  for delete using (bucket_id = 'manifests' and public.is_admin());

create policy "public read blog-images" on storage.objects
  for select using (bucket_id = 'blog-images');
create policy "admin write blog-images" on storage.objects
  for insert with check (bucket_id = 'blog-images' and public.is_admin());
create policy "admin update blog-images" on storage.objects
  for update using (bucket_id = 'blog-images' and public.is_admin());
create policy "admin delete blog-images" on storage.objects
  for delete using (bucket_id = 'blog-images' and public.is_admin());
