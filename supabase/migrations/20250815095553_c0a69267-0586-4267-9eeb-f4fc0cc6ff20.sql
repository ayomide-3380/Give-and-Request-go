-- Fix security vulnerability: Mask contact information from unauthorized users
-- Drop the current overly permissive policy
DROP POLICY IF EXISTS "Authenticated users can view available donations" ON public.donations;

-- Create a policy that only shows full details (including contact info) to the donation owner
CREATE POLICY "Users can view their own donations with contact info" 
ON public.donations 
FOR SELECT 
USING (
  auth.uid() = user_id 
  AND is_available = true
);

-- Create a view for public donation browsing that excludes sensitive contact information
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
  user_id,
  -- Mask contact information for privacy
  CASE 
    WHEN auth.uid() = user_id THEN email 
    ELSE NULL 
  END as email,
  CASE 
    WHEN auth.uid() = user_id THEN phone 
    ELSE NULL 
  END as phone,
  CASE 
    WHEN auth.uid() = user_id THEN contact 
    ELSE 'Contact through platform' 
  END as contact
FROM public.donations
WHERE is_available = true AND auth.uid() IS NOT NULL;

-- Grant access to the view for authenticated users
GRANT SELECT ON public.public_donations TO authenticated;

-- Enable RLS on the view
ALTER VIEW public.public_donations SET (security_invoker = on);