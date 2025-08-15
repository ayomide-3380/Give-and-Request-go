-- Fix security vulnerability: Secure public_donations view with proper RLS
-- First, drop the existing view to recreate it properly
DROP VIEW IF EXISTS public.public_donations;

-- Create a more secure view that completely removes contact information for public browsing
CREATE OR REPLACE VIEW public.public_donations AS
SELECT 
  id,
  title,
  description,
  category,
  condition,
  location,
  photos,
  created_at,
  is_available,
  user_id
  -- Completely remove contact fields from public view for security
FROM public.donations
WHERE is_available = true;

-- Enable RLS on the view
ALTER VIEW public.public_donations ENABLE ROW LEVEL SECURITY;

-- Create RLS policy for the view - only authenticated users can access
CREATE POLICY "Authenticated users can browse donations" 
ON public.public_donations 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

-- Grant access to authenticated users only
GRANT SELECT ON public.public_donations TO authenticated;

-- Create a separate secure function for contact information access
-- This will only be accessible when a user makes a legitimate request
CREATE OR REPLACE FUNCTION public.get_donation_contact(donation_id bigint)
RETURNS TABLE(email text, phone text, contact text)
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT 
    d.email,
    d.phone,
    d.contact
  FROM public.donations d
  WHERE d.id = donation_id 
    AND d.is_available = true
    AND (
      -- Only the owner can see their own contact info
      d.user_id = auth.uid()
      -- Future: Add logic for users who made approved requests
    );
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION public.get_donation_contact(bigint) TO authenticated;