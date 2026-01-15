-- Add DELETE policy for site_analytics table
CREATE POLICY "Allow public deletes for analytics" 
ON public.site_analytics 
FOR DELETE 
USING (true);