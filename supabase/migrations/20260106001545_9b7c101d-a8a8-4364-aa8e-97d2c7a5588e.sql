-- Add tutorial video URL column to site_config
ALTER TABLE public.site_config 
ADD COLUMN tutorial_video_url text DEFAULT NULL;