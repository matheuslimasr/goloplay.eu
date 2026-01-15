CREATE EXTENSION IF NOT EXISTS "pg_graphql";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";
CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";
CREATE EXTENSION IF NOT EXISTS "plpgsql";
CREATE EXTENSION IF NOT EXISTS "supabase_vault";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";
BEGIN;

--
-- PostgreSQL database dump
--


-- Dumped from database version 17.6
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--



SET default_table_access_method = heap;

--
-- Name: apk_config; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.apk_config (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    file_name text NOT NULL,
    file_url text NOT NULL,
    file_size_bytes bigint,
    version text,
    uploaded_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: site_analytics; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.site_analytics (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    session_id text NOT NULL,
    ip_address text,
    user_agent text,
    referrer text,
    page_url text,
    clicked_download boolean DEFAULT false,
    time_on_site_seconds integer DEFAULT 0,
    entered_at timestamp with time zone DEFAULT now() NOT NULL,
    left_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE ONLY public.site_analytics REPLICA IDENTITY FULL;


--
-- Name: site_config; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.site_config (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    site_name text DEFAULT 'GoleadasApp'::text NOT NULL,
    site_description text DEFAULT 'Descarga GoleadasApp gratis. Resultados en vivo, estadísticas, notificaciones de goles y todas las ligas del mundo.'::text,
    site_keywords text DEFAULT 'fútbol, app fútbol, resultados en vivo, apk fútbol, liga mx, la liga, premier league'::text,
    canonical_url text DEFAULT 'https://goleadasapp.com'::text,
    og_title text,
    og_description text,
    og_image text,
    twitter_card text DEFAULT 'summary_large_image'::text,
    twitter_site text,
    twitter_image text,
    custom_head_code text,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    hero_image_url text,
    site_language text DEFAULT 'es'::text NOT NULL
);


--
-- Name: apk_config apk_config_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.apk_config
    ADD CONSTRAINT apk_config_pkey PRIMARY KEY (id);


--
-- Name: site_analytics site_analytics_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.site_analytics
    ADD CONSTRAINT site_analytics_pkey PRIMARY KEY (id);


--
-- Name: site_config site_config_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.site_config
    ADD CONSTRAINT site_config_pkey PRIMARY KEY (id);


--
-- Name: idx_site_analytics_entered_at; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_site_analytics_entered_at ON public.site_analytics USING btree (entered_at DESC);


--
-- Name: idx_site_analytics_session; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_site_analytics_session ON public.site_analytics USING btree (session_id);


--
-- Name: site_analytics Allow public inserts for tracking; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Allow public inserts for tracking" ON public.site_analytics FOR INSERT WITH CHECK (true);


--
-- Name: site_analytics Allow public reads for analytics; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Allow public reads for analytics" ON public.site_analytics FOR SELECT USING (true);


--
-- Name: site_analytics Allow public updates for tracking; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Allow public updates for tracking" ON public.site_analytics FOR UPDATE USING (true);


--
-- Name: apk_config Anyone can delete APK config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can delete APK config" ON public.apk_config FOR DELETE USING (true);


--
-- Name: apk_config Anyone can insert APK config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can insert APK config" ON public.apk_config FOR INSERT WITH CHECK (true);


--
-- Name: site_config Anyone can insert site config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can insert site config" ON public.site_config FOR INSERT WITH CHECK (true);


--
-- Name: apk_config Anyone can read APK config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can read APK config" ON public.apk_config FOR SELECT USING (true);


--
-- Name: site_config Anyone can read site config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can read site config" ON public.site_config FOR SELECT USING (true);


--
-- Name: apk_config Anyone can update APK config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can update APK config" ON public.apk_config FOR UPDATE USING (true);


--
-- Name: site_config Anyone can update site config; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can update site config" ON public.site_config FOR UPDATE USING (true);


--
-- Name: apk_config; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.apk_config ENABLE ROW LEVEL SECURITY;

--
-- Name: site_analytics; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.site_analytics ENABLE ROW LEVEL SECURITY;

--
-- Name: site_config; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;

--
-- PostgreSQL database dump complete
--




COMMIT;