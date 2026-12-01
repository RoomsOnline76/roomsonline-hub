DROP POLICY IF EXISTS "Users can update their own avatar" ON storage.objects;
CREATE POLICY "Users can update their own avatar" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'property-images' AND owner_id = (select auth.uid()::text) AND name LIKE ('avatars/' || (select auth.uid()::text) || '-%'))
WITH CHECK (bucket_id = 'property-images' AND owner_id = (select auth.uid()::text) AND name LIKE ('avatars/' || (select auth.uid()::text) || '-%'));