-- Fix security vulnerability: Replace view with secure function approach
-- Drop the problematic view
DROP VIEW IF EXISTS public.public_donations;

-- Create a secure function that returns safe donation data without contact info
CREATE OR REPLACE FUNCTION public.get_public_donations()
RETURNS TABLE(
  id bigint,
  title text,
  description text,
  category text,
  condition text,
  location text,
  photos text[],
  created_at timestamp with time zone,
  is_available boolean,
  user_id uuid
)
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT 
    d.id,
    d.title,
    d.description,
    d.category,
    d.condition,
    d.location,
    d.photos,
    d.created_at,
    d.is_available,
    d.user_id
  FROM public.donations d
  WHERE d.is_available = true
    AND auth.uid() IS NOT NULL  -- Require authentication
  ORDER BY d.created_at DESC;
$$;

-- Grant execute permission to authenticated users only
GRANT EXECUTE ON FUNCTION public.get_public_donations() TO authenticated;

-- Keep the existing secure contact function for when needed
-- (already created in previous migration)