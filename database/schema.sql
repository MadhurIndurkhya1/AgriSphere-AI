--
-- PostgreSQL database dump
--

\restrict xcRbg6n8LMyMZb0t1u1PSjqfyAFUsPKUNtkbJUizbv5At9xIw7X3xmLfXnGzcAi

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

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

CREATE SCHEMA public;


--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS 'standard public schema';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: crop_suitability; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.crop_suitability (
    suitability_id integer NOT NULL,
    crop_id integer NOT NULL,
    season character varying(50) NOT NULL,
    soil_type character varying(100) NOT NULL,
    irrigation character varying(100) NOT NULL,
    state character varying(100),
    agro_climatic_zone character varying(150),
    suitability_description text NOT NULL,
    source_name character varying(255),
    source_url text,
    verification_status character varying(30) DEFAULT 'pending'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT crop_suitability_verification_status_check CHECK (((verification_status)::text = ANY ((ARRAY['pending'::character varying, 'verified'::character varying, 'sample'::character varying])::text[])))
);


--
-- Name: crop_suitability_suitability_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.crop_suitability_suitability_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: crop_suitability_suitability_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.crop_suitability_suitability_id_seq OWNED BY public.crop_suitability.suitability_id;


--
-- Name: crop_yield_benchmarks; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.crop_yield_benchmarks (
    benchmark_id integer NOT NULL,
    crop_name character varying(100) NOT NULL,
    season character varying(50) NOT NULL,
    yield_kg_per_hectare numeric(12,2) NOT NULL,
    reference_period character varying(50) NOT NULL,
    geography character varying(100) DEFAULT 'India'::character varying NOT NULL,
    source_name character varying(255) NOT NULL,
    source_url text NOT NULL,
    source_table character varying(100),
    notes text,
    verification_status character varying(30) DEFAULT 'pending'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT crop_yield_benchmarks_season_check CHECK (((season)::text = ANY ((ARRAY['Kharif'::character varying, 'Rabi'::character varying, 'Zaid'::character varying, 'Summer'::character varying, 'Annual'::character varying])::text[]))),
    CONSTRAINT crop_yield_benchmarks_verification_status_check CHECK (((verification_status)::text = ANY ((ARRAY['pending'::character varying, 'verified'::character varying])::text[]))),
    CONSTRAINT crop_yield_benchmarks_yield_kg_per_hectare_check CHECK ((yield_kg_per_hectare > (0)::numeric))
);


--
-- Name: crop_yield_benchmarks_benchmark_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.crop_yield_benchmarks_benchmark_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: crop_yield_benchmarks_benchmark_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.crop_yield_benchmarks_benchmark_id_seq OWNED BY public.crop_yield_benchmarks.benchmark_id;


--
-- Name: crops; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.crops (
    crop_id integer NOT NULL,
    name character varying(100) NOT NULL,
    season character varying(50),
    soil_type character varying(100),
    suitable_irrigation character varying(100),
    description text
);


--
-- Name: crops_crop_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.crops_crop_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: crops_crop_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.crops_crop_id_seq OWNED BY public.crops.crop_id;


--
-- Name: cultivation_costs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.cultivation_costs (
    cost_id integer NOT NULL,
    crop_name character varying(100) NOT NULL,
    season character varying(50) NOT NULL,
    cost_per_quintal numeric(10,2) NOT NULL,
    cost_basis character varying(30) NOT NULL,
    reference_period character varying(50) NOT NULL,
    geography character varying(100) DEFAULT 'India'::character varying NOT NULL,
    source_name character varying(255) NOT NULL,
    source_url text NOT NULL,
    verification_status character varying(30) DEFAULT 'pending'::character varying NOT NULL,
    notes text,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: cultivation_costs_cost_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.cultivation_costs_cost_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: cultivation_costs_cost_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.cultivation_costs_cost_id_seq OWNED BY public.cultivation_costs.cost_id;


--
-- Name: farm_condition_coverage; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.farm_condition_coverage (
    coverage_id integer NOT NULL,
    soil_type character varying(100) NOT NULL,
    season character varying(50) NOT NULL,
    irrigation character varying(100) NOT NULL,
    verification_status character varying(30) DEFAULT 'pending'::character varying NOT NULL,
    source_name character varying(255),
    source_url text,
    notes text,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT farm_condition_coverage_verification_status_check CHECK (((verification_status)::text = ANY ((ARRAY['pending'::character varying, 'verified'::character varying, 'unavailable'::character varying])::text[])))
);


--
-- Name: farm_condition_coverage_coverage_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.farm_condition_coverage_coverage_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: farm_condition_coverage_coverage_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.farm_condition_coverage_coverage_id_seq OWNED BY public.farm_condition_coverage.coverage_id;


--
-- Name: market_prices; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.market_prices (
    id integer NOT NULL,
    crop_name character varying(100) NOT NULL,
    price_per_quintal numeric(10,2) NOT NULL,
    mandi_name character varying(150) NOT NULL,
    category character varying(100) NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: market_prices_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.market_prices_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: market_prices_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.market_prices_id_seq OWNED BY public.market_prices.id;


--
-- Name: recommendations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.recommendations (
    recommendation_id integer NOT NULL,
    crop_id integer,
    soil_type character varying(100),
    season character varying(50),
    farm_area numeric(10,2),
    irrigation character varying(100),
    expected_yield numeric(10,2),
    estimated_profit numeric(12,2),
    risk_level character varying(50),
    recommendation_score numeric(5,2),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT recommendations_farm_area_range CHECK (((farm_area >= (1)::numeric) AND (farm_area <= (500)::numeric)))
);


--
-- Name: recommendations_recommendation_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.recommendations_recommendation_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: recommendations_recommendation_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.recommendations_recommendation_id_seq OWNED BY public.recommendations.recommendation_id;


--
-- Name: weather; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.weather (
    weather_id integer NOT NULL,
    location character varying(100) NOT NULL,
    weather_date date NOT NULL,
    temperature numeric(5,2),
    rainfall numeric(6,2),
    humidity numeric(5,2),
    forecast character varying(100),
    alert character varying(200)
);


--
-- Name: weather_weather_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.weather_weather_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: weather_weather_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.weather_weather_id_seq OWNED BY public.weather.weather_id;


--
-- Name: yield_predictions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.yield_predictions (
    prediction_id integer NOT NULL,
    crop_name character varying(100) NOT NULL,
    soil_type character varying(100) NOT NULL,
    season character varying(50) NOT NULL,
    farm_area numeric(10,2) NOT NULL,
    irrigation character varying(50) NOT NULL,
    yield_per_acre numeric(10,2) NOT NULL,
    total_production numeric(10,2) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    benchmark_season character varying(50),
    benchmark_source character varying(255),
    reference_period character varying(50),
    yield_kg_per_hectare numeric(12,2)
);


--
-- Name: yield_predictions_prediction_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.yield_predictions_prediction_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: yield_predictions_prediction_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.yield_predictions_prediction_id_seq OWNED BY public.yield_predictions.prediction_id;


--
-- Name: crop_suitability suitability_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crop_suitability ALTER COLUMN suitability_id SET DEFAULT nextval('public.crop_suitability_suitability_id_seq'::regclass);


--
-- Name: crop_yield_benchmarks benchmark_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crop_yield_benchmarks ALTER COLUMN benchmark_id SET DEFAULT nextval('public.crop_yield_benchmarks_benchmark_id_seq'::regclass);


--
-- Name: crops crop_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crops ALTER COLUMN crop_id SET DEFAULT nextval('public.crops_crop_id_seq'::regclass);


--
-- Name: cultivation_costs cost_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.cultivation_costs ALTER COLUMN cost_id SET DEFAULT nextval('public.cultivation_costs_cost_id_seq'::regclass);


--
-- Name: farm_condition_coverage coverage_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.farm_condition_coverage ALTER COLUMN coverage_id SET DEFAULT nextval('public.farm_condition_coverage_coverage_id_seq'::regclass);


--
-- Name: market_prices id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.market_prices ALTER COLUMN id SET DEFAULT nextval('public.market_prices_id_seq'::regclass);


--
-- Name: recommendations recommendation_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.recommendations ALTER COLUMN recommendation_id SET DEFAULT nextval('public.recommendations_recommendation_id_seq'::regclass);


--
-- Name: weather weather_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.weather ALTER COLUMN weather_id SET DEFAULT nextval('public.weather_weather_id_seq'::regclass);


--
-- Name: yield_predictions prediction_id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.yield_predictions ALTER COLUMN prediction_id SET DEFAULT nextval('public.yield_predictions_prediction_id_seq'::regclass);


--
-- Name: crop_suitability crop_suitability_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crop_suitability
    ADD CONSTRAINT crop_suitability_pkey PRIMARY KEY (suitability_id);


--
-- Name: crop_yield_benchmarks crop_yield_benchmarks_crop_name_season_reference_period_geo_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crop_yield_benchmarks
    ADD CONSTRAINT crop_yield_benchmarks_crop_name_season_reference_period_geo_key UNIQUE (crop_name, season, reference_period, geography);


--
-- Name: crop_yield_benchmarks crop_yield_benchmarks_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crop_yield_benchmarks
    ADD CONSTRAINT crop_yield_benchmarks_pkey PRIMARY KEY (benchmark_id);


--
-- Name: crops crops_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crops
    ADD CONSTRAINT crops_pkey PRIMARY KEY (crop_id);


--
-- Name: cultivation_costs cultivation_costs_crop_name_season_reference_period_geograp_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.cultivation_costs
    ADD CONSTRAINT cultivation_costs_crop_name_season_reference_period_geograp_key UNIQUE (crop_name, season, reference_period, geography);


--
-- Name: cultivation_costs cultivation_costs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.cultivation_costs
    ADD CONSTRAINT cultivation_costs_pkey PRIMARY KEY (cost_id);


--
-- Name: farm_condition_coverage farm_condition_coverage_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.farm_condition_coverage
    ADD CONSTRAINT farm_condition_coverage_pkey PRIMARY KEY (coverage_id);


--
-- Name: farm_condition_coverage farm_condition_coverage_soil_type_season_irrigation_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.farm_condition_coverage
    ADD CONSTRAINT farm_condition_coverage_soil_type_season_irrigation_key UNIQUE (soil_type, season, irrigation);


--
-- Name: market_prices market_prices_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.market_prices
    ADD CONSTRAINT market_prices_pkey PRIMARY KEY (id);


--
-- Name: recommendations recommendations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.recommendations
    ADD CONSTRAINT recommendations_pkey PRIMARY KEY (recommendation_id);


--
-- Name: weather weather_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.weather
    ADD CONSTRAINT weather_pkey PRIMARY KEY (weather_id);


--
-- Name: yield_predictions yield_predictions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.yield_predictions
    ADD CONSTRAINT yield_predictions_pkey PRIMARY KEY (prediction_id);


--
-- Name: idx_crop_suitability_crop_season; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_crop_suitability_crop_season ON public.crop_suitability USING btree (crop_id, season);


--
-- Name: idx_crop_suitability_state; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_crop_suitability_state ON public.crop_suitability USING btree (state);


--
-- Name: weather_location_date_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX weather_location_date_unique ON public.weather USING btree (location, weather_date);


--
-- Name: crop_suitability crop_suitability_crop_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crop_suitability
    ADD CONSTRAINT crop_suitability_crop_id_fkey FOREIGN KEY (crop_id) REFERENCES public.crops(crop_id) ON DELETE RESTRICT;


--
-- Name: recommendations recommendations_crop_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.recommendations
    ADD CONSTRAINT recommendations_crop_id_fkey FOREIGN KEY (crop_id) REFERENCES public.crops(crop_id);


--
-- PostgreSQL database dump complete
--

\unrestrict xcRbg6n8LMyMZb0t1u1PSjqfyAFUsPKUNtkbJUizbv5At9xIw7X3xmLfXnGzcAi
