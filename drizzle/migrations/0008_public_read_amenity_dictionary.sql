GRANT SELECT ON public.ru_amenities TO anon;
CREATE POLICY "Visitors can read the amenity dictionary" ON public.ru_amenities FOR SELECT TO anon USING (is_active = true);