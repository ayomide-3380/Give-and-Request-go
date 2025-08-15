-- Fix security vulnerability: Restrict donations access to authenticated users only
-- Remove the overly permissive policy that allows anyone to view contact information
DROP POLICY IF EXISTS "View available donations" ON public.donations;

-- Create a new policy that requires authentication to view donations
CREATE POLICY "Authenticated users can view available donations" 
ON public.donations 
FOR SELECT 
USING (
  auth.uid() IS NOT NULL 
  AND is_available = true
);