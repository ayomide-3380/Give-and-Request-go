-- Add phone number and contact columns to donations table
ALTER TABLE public.donations 
ADD COLUMN phone TEXT,
ADD COLUMN email TEXT;