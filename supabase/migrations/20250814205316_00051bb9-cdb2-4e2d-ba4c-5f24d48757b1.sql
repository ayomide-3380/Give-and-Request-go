-- Create storage bucket for donation photos
INSERT INTO storage.buckets (id, name, public) VALUES ('donation-photos', 'donation-photos', true);

-- Create policies for donation photo uploads
CREATE POLICY "Users can upload their own donation photos" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'donation-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Donation photos are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'donation-photos');

CREATE POLICY "Users can update their own donation photos" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'donation-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own donation photos" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'donation-photos' AND auth.uid()::text = (storage.foldername(name))[1]);