--
-- PostgreSQL database dump
--

\restrict phmj85stXLyKfhQYQWMHwb7Lq5zgvcQL8PzyGlcPzyPycPTeS4WKaXA0nT2QoJw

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
-- Data for Name: crops; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.crops (crop_id, name, season, soil_type, suitable_irrigation, description) FROM stdin;
1	Wheat	Rabi	Loamy	Canal Irrigation	Suitable for cool and dry growing conditions.
2	Rice	Kharif	Alluvial	Canal Irrigation	Requires warm conditions and sufficient water.
3	Soybean	Kharif	Black	Rainfed	Suitable for warm conditions and black soil.
4	Maize	Kharif	Loamy	Sprinkler	Suitable for well-drained fertile soil.
5	Watermelon	Zaid	Sandy	Drip Irrigation	Requires warm weather and good irrigation.
34	Lentil	Rabi	Multiple	Multiple	Winter pulse crop; suitability varies by region.
35	Groundnut	Kharif	Multiple	Multiple	Oilseed crop; regional suitability varies.
36	Summer Green Gram	Zaid	Multiple	Multiple	Short-duration summer pulse; suitability varies by region.
37	Mustard	Rabi	Multiple	Multiple	Winter oilseed crop; suitability varies by region.
38	Black Gram	Kharif	Multiple	Multiple	Kharif cultivation; regional suitability varies.
39	Barley	Rabi	Multiple	Multiple	Winter crop; suitability varies by region.
40	Cucumber	Zaid	Multiple	Multiple	Summer crop; suitability varies by region.
41	Pigeon Pea	Kharif	Multiple	Multiple	Seasonal pulse crop; suitability varies by region.
42	Chickpea	Rabi	Multiple	Multiple	Winter pulse crop; suitability varies by region.
43	Pearl Millet	Kharif	Multiple	Multiple	Seasonal crop; suitability varies by region.
44	Field Pea	Rabi	Multiple	Multiple	Winter pulse crop; suitability varies by region.
45	Cotton	Kharif	Multiple	Multiple	Commercial crop; regional suitability varies.
46	Sorghum	Kharif	Multiple	Multiple	Seasonal crop; suitability varies by region.
47	Muskmelon	Zaid	Multiple	Multiple	Summer crop; suitability varies by region.
48	Green Gram	Kharif	Multiple	Multiple	Kharif cultivation; regional suitability varies.
\.


--
-- Data for Name: crop_suitability; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.crop_suitability (suitability_id, crop_id, season, soil_type, irrigation, state, agro_climatic_zone, suitability_description, source_name, source_url, verification_status, created_at) FROM stdin;
1	1	Rabi	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Rabi cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
2	2	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
3	3	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
4	4	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
5	5	Zaid	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Zaid cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
6	34	Rabi	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Rabi cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
7	35	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
8	36	Zaid	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed as summer moong in the ICAR national Zaid cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
9	37	Rabi	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Rabi cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
10	39	Rabi	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Rabi cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
11	40	Zaid	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Zaid cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
12	41	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed as tur in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
13	42	Rabi	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed as gram in the ICAR national Rabi cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
14	43	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed as bajra in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
15	44	Rabi	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed as peas in the ICAR national Rabi cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
16	45	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
17	46	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
18	47	Zaid	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed in the ICAR national Zaid cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
19	48	Kharif	Not specified in national source	Not specified in national source	India (national calendar)	National seasonal calendar	Listed as moong in the ICAR national Kharif cropping calendar.	ICAR - India BRICS Agricultural Research Platform	https://www.icar.gov.in/sites/default/files/Circulars/India_BRICS_Agriculture_Report.pdf	verified	2026-11-15 21:32:39.211878
20	1	Rabi	Not specified by source	Irrigated	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as an irrigated Rabi crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
21	2	Kharif	Not specified by source	Irrigated	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as an irrigated Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
22	3	Kharif	Not specified by source	Rainfed	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as a rainfed Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
23	4	Kharif	Not specified by source	Rainfed	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as a rainfed Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
24	35	Kharif	Not specified by source	Rainfed	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as a rainfed Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
25	41	Kharif	Not specified by source	Rainfed	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as a rainfed Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
26	45	Kharif	Not specified by source	Rainfed	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as a rainfed Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
27	45	Kharif	Not specified by source	Irrigated	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as an irrigated Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
28	46	Kharif	Not specified by source	Rainfed	Madhya Pradesh - Barwani district	Nimar Valley Zone (MP-11)	Recorded as a rainfed Kharif crop in the historical district crop-area table.	ICAR-CRIDA District Agriculture Contingency Plan: Barwani	https://www.icar-crida.res.in/CP-2012/statewiseplans/madhya%20pradesh/MP1-Badwani-26.6.2012.pdf	pending	2026-11-15 21:34:14.368802
\.


--
-- Data for Name: crop_yield_benchmarks; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.crop_yield_benchmarks (benchmark_id, crop_name, season, yield_kg_per_hectare, reference_period, geography, source_name, source_url, source_table, notes, verification_status, created_at) FROM stdin;
1	Rice	Kharif	2732.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	National seasonal average; not soil or irrigation specific.	verified	2026-11-17 18:15:14.383073
2	Rice	Rabi	3543.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	National seasonal average; not soil or irrigation specific.	verified	2026-11-17 18:15:14.383073
3	Wheat	Rabi	3547.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	National seasonal average; not soil or irrigation specific.	verified	2026-11-17 18:15:14.383073
4	Maize	Kharif	2847.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	National seasonal average; not soil or irrigation specific.	verified	2026-11-17 18:15:14.383073
5	Maize	Rabi	5206.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	National seasonal average; not soil or irrigation specific.	verified	2026-11-17 18:15:14.383073
6	Sorghum	Kharif	1152.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	Source crop Jowar; mapped to Sorghum. National seasonal average.	verified	2026-11-17 18:15:14.383073
7	Sorghum	Rabi	1129.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	Source crop Jowar; mapped to Sorghum. National seasonal average.	verified	2026-11-17 18:15:14.383073
8	Pearl Millet	Kharif	1427.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.1	Source crop Bajra; mapped to Pearl Millet. National average.	verified	2026-11-17 18:15:14.383073
9	Pigeon Pea	Kharif	852.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	Source crop Tur; mapped to Pigeon Pea. National average.	verified	2026-11-17 18:15:14.383073
10	Chickpea	Rabi	1199.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	Source crop Gram; mapped to Chickpea. National average.	verified	2026-11-17 18:15:14.383073
11	Groundnut	Annual	1945.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%bf%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	Annual national average; not season-specific.	verified	2026-11-17 18:15:14.383073
12	Soybean	Annual	1071.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	Annual national average; not season-specific.	verified	2026-11-17 18:15:14.383073
13	Mustard	Annual	1468.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%bf-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	Annual national average; not season-specific.	verified	2026-11-17 18:15:14.383073
14	Cotton	Annual	440.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%bf%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	Annual national average; cotton yield is reported in kg/ha.	verified	2026-11-17 18:15:14.383073
15	Rice	Summer	3332.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide Summer average; not soil- or irrigation-specific.	verified	2026-11-17 18:17:43.150261
16	Maize	Summer	4743.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide Summer average; not soil- or irrigation-specific.	verified	2026-11-17 18:17:43.150261
17	Sorghum	Summer	727.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	India-wide Summer average; not soil- or irrigation-specific.	verified	2026-11-17 18:17:43.150261
18	Pearl Millet	Summer	2526.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide Summer average; not soil- or irrigation-specific.	verified	2026-11-17 18:17:43.150261
19	Rice	Annual	2835.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
20	Wheat	Annual	3547.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
21	Maize	Annual	3422.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
22	Sorghum	Annual	1135.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9d??-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
23	Pearl Millet	Annual	1468.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%bf-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
24	Pigeon Pea	Annual	852.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%bf%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
25	Chickpea	Annual	1199.00	2020-21 to 2024-25 average	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%bf-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8f%E0%A4%95-%E0%A4%9???-2024%E2%80%9325.pdf	Table 2.1	India-wide aggregate Total from source; not soil- or irrigation-specific.	verified	2026-11-17 18:19:08.552393
26	Barley	Rabi	3159.00	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.27	All-India yield for 2024-25	verified	2026-11-18 20:54:40.776315
27	Lentil	Rabi	973.00	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.27	All-India yield for 2024-25	verified	2026-11-18 20:54:40.776315
28	Green Gram	Kharif	520.00	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.27	Moong Kharif, All-India yield for 2024-25	verified	2026-11-18 20:54:40.776315
29	Summer Green Gram	Summer	1009.00	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.27	Moong Summer, All-India yield for 2024-25	verified	2026-11-18 20:54:40.776315
30	Cucumber	Annual	14270.27	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.47	Annual yield calculated from 2024-25 area and production; kg per hectare	verified	2026-11-18 20:57:36.86205
31	Muskmelon	Annual	21623.38	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.47	Annual yield calculated from 2024-25 area and production; kg per hectare	verified	2026-11-18 20:57:36.86205
32	Watermelon	Annual	29071.43	2024-25	India	Agricultural Statistics at a Glance 2024-25, Government of India	https://desagri.gov.in/wp-content/uploads/2024/11/Agricultural-Statisitcs-at-a-Glance-2024-25_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A0%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024%E2%80%9325.pdf	Table 2.47	Annual yield calculated from 2024-25 area and production; kg per hectare	verified	2026-11-18 20:57:36.86205
\.


--
-- Data for Name: cultivation_costs; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.cultivation_costs (cost_id, crop_name, season, cost_per_quintal, cost_basis, reference_period, geography, source_name, source_url, verification_status, notes, created_at) FROM stdin;
1	Rice	Kharif	1533.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official commodity: Paddy	2026-11-21 20:49:36.387796
2	Maize	Kharif	1447.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official national projected cost	2026-11-21 20:49:36.387796
3	Cotton	Kharif	4747.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official national projected cost	2026-11-21 20:49:36.387796
4	Groundnut	Kharif	4522.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official commodity: Groundnut in shell	2026-11-21 20:49:36.387796
5	Soybean	Kharif	3261.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official national projected cost	2026-11-21 20:49:36.387796
6	Mustard	Rabi	3011.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official commodity: Rapeseed and Mustard	2026-11-21 20:49:36.387796
7	Wheat	Rabi	1182.00	A2+FL	2024-25	India	Agricultural Statistics at a Glance 2024-25, Table 2.72	https://desagri.gov.in/wp-content/uploads/2025/11/Agricultural-Statistics-at-a-Glance-2024_%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF-%E0%A4%B8%E0%A4%BE%E0%A4%82%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%BF%E0%A4%95%E0%A5%80-%E0%A4%8F%E0%A4%95-%E0%A4%9D%E0%A4%B2%E0%A4%95-2024.pdf	verified	Official national projected cost	2026-11-21 20:49:36.387796
\.


--
-- Data for Name: farm_condition_coverage; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.farm_condition_coverage (coverage_id, soil_type, season, irrigation, verification_status, source_name, source_url, notes, created_at) FROM stdin;
1	Alluvial	Kharif	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
2	Black	Kharif	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
3	Red	Kharif	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
4	Laterite	Kharif	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
5	Loamy	Kharif	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
6	Alluvial	Rabi	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
7	Black	Rabi	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
8	Red	Rabi	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
9	Laterite	Rabi	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
10	Loamy	Rabi	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
16	Alluvial	Kharif	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
17	Black	Kharif	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
18	Red	Kharif	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
19	Laterite	Kharif	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
20	Loamy	Kharif	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
21	Alluvial	Rabi	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
22	Black	Rabi	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
23	Red	Rabi	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
24	Laterite	Rabi	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
25	Loamy	Rabi	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
31	Alluvial	Kharif	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
32	Black	Kharif	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
33	Red	Kharif	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
34	Laterite	Kharif	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
35	Loamy	Kharif	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
36	Alluvial	Rabi	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
37	Black	Rabi	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
38	Red	Rabi	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
39	Laterite	Rabi	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
40	Loamy	Rabi	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
11	Alluvial	Summer	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
12	Black	Summer	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
13	Red	Summer	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
14	Laterite	Summer	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
15	Loamy	Summer	Rainfed	pending	\N	\N	\N	2026-11-17 16:42:43.632042
26	Alluvial	Summer	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
27	Black	Summer	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
28	Red	Summer	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
29	Laterite	Summer	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
30	Loamy	Summer	Drip	pending	\N	\N	\N	2026-11-17 16:42:43.632042
41	Alluvial	Summer	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
42	Black	Summer	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
43	Red	Summer	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
44	Laterite	Summer	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
45	Loamy	Summer	Sprinkler	pending	\N	\N	\N	2026-11-17 16:42:43.632042
46	Alluvial	Kharif	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
47	Black	Kharif	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
48	Red	Kharif	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
49	Laterite	Kharif	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
50	Loamy	Kharif	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
51	Alluvial	Rabi	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
52	Black	Rabi	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
53	Red	Rabi	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
54	Laterite	Rabi	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
55	Loamy	Rabi	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
56	Alluvial	Summer	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
57	Black	Summer	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
58	Red	Summer	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
59	Laterite	Summer	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
60	Loamy	Summer	Canal	pending	\N	\N	\N	2026-11-17 16:42:43.632042
\.


--
-- Data for Name: market_prices; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.market_prices (id, crop_name, price_per_quintal, mandi_name, category, updated_at) FROM stdin;
1	Soybean	4850.00	Indore Mandi	Oilseeds	2026-10-24 18:36:53.745124
2	Wheat	2625.00	Bhopal Mandi	Cereals	2026-10-24 18:36:53.745124
3	Rice	3200.00	Raipur Mandi	Cereals	2026-10-24 18:36:53.745124
4	Maize	2250.00	Indore Mandi	Cereals	2026-10-24 18:36:53.745124
5	Mustard	5700.00	Jaipur Mandi	Oilseeds	2026-10-24 18:36:53.745124
6	Gram	5600.00	Bhopal Mandi	Pulses	2026-10-24 18:36:53.745124
7	Cotton	7200.00	Nagpur Mandi	Cash Crops	2026-10-24 18:36:53.745124
8	Groundnut	6100.00	Indore Mandi	Oilseeds	2026-10-24 18:36:53.745124
9	Soybean	5708.00	Indore Mandi	Cereals	2026-10-24 18:58:58.793364
10	Wheat	2960.00	Indore	Food Grain	2026-11-09 22:06:26.831185
\.


--
-- Data for Name: recommendations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.recommendations (recommendation_id, crop_id, soil_type, season, farm_area, irrigation, expected_yield, estimated_profit, risk_level, recommendation_score, created_at) FROM stdin;
1	3	Black	Kharif	5.00	Rainfed	2.50	40000.00	Low	90.00	2026-10-23 19:11:05.291514
2	3	Black	Kharif	5.00	Rainfed	2.50	40000.00	Low	90.00	2026-10-23 19:11:40.616372
3	3	Black	Kharif	5.00	Rainfed	2.50	40000.00	Low	90.00	2026-10-23 19:11:41.601755
4	3	Black	Kharif	2.50	Drip	2.50	40000.00	Low	90.00	2026-10-27 19:46:24.195655
5	3	Black	Kharif	2.50	Drip	2.50	40000.00	Low	90.00	2026-10-27 19:47:09.187665
\.


--
-- Data for Name: weather; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.weather (weather_id, location, weather_date, temperature, rainfall, humidity, forecast, alert) FROM stdin;
1	Datia	2026-10-23	28.50	12.50	75.00	Rainy	Moderate rainfall expected
209	Datia	2026-11-21	20.10	0.00	69.00	Clear sky	\N
2	Datia	2026-10-24	31.40	0.00	34.00	Clear	\N
216	Datia	2026-11-22	18.60	0.00	69.00	Clear sky	\N
134	Datia	2026-11-15	22.30	0.00	66.00	Clear sky	\N
164	Indore, Indore district, Madhya Pradesh	2026-11-16	25.60	0.00	40.00	Clear sky	\N
62	Datia	2026-10-31	23.30	0.00	72.00	Clear	\N
72	Datia	2026-11-04	24.60	0.00	49.00	Clear	\N
73	Datia	2026-11-07	24.20	0.00	56.00	Clear	\N
162	Datia	2026-11-16	21.10	0.00	49.00	Clear sky	\N
83	Datia	2026-11-09	21.20	0.00	71.00	Clear	\N
178	Datia	2026-11-17	21.30	0.00	56.00	Clear sky	\N
90	Datia	2026-11-10	21.80	0.00	63.00	Clear	\N
191	Shujālpur, Shājāpur District, Madhya Pradesh	2026-11-18	20.60	0.00	58.00	Clear sky	\N
100	Datia	2026-11-12	22.50	0.00	55.00	Clear	\N
106	Datia	2026-11-13	24.40	0.00	58.00	Partly cloudy	\N
114	Berchhādātār, Shājāpur District, Madhya Pradesh	2026-11-14	21.20	0.00	65.00	Clear sky	\N
186	Datia	2026-11-18	18.30	0.00	60.00	Clear sky	\N
110	Datia	2026-11-14	23.00	0.00	61.00	Clear sky	\N
138	Bhopal, Bhopal District, Madhya Pradesh	2026-11-15	23.20	0.00	54.00	Mainly clear	\N
141	Sehore, Madhya Pradesh	2026-11-15	21.70	0.00	57.00	Clear sky	\N
\.


--
-- Data for Name: yield_predictions; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.yield_predictions (prediction_id, crop_name, soil_type, season, farm_area, irrigation, yield_per_acre, total_production, created_at, benchmark_season, benchmark_source, reference_period, yield_kg_per_hectare) FROM stdin;
1	Soybean	Black	Kharif	2.50	Drip	0.90	2.25	2026-10-31 21:36:53.238999	\N	\N	\N	\N
2	Soybean	Black	Kharif	2.50	Drip	0.90	2.25	2026-11-02 20:04:55.189619	\N	\N	\N	\N
3	Soybean	Black	Kharif	2.50	Drip	0.90	2.25	2026-11-02 20:27:45.207165	\N	\N	\N	\N
4	Soybean	Black	Kharif	5.00	Drip	0.90	4.50	2026-11-02 20:30:06.824529	\N	\N	\N	\N
5	Soybean	Black	Kharif	28.00	Drip	0.90	25.20	2026-11-02 20:42:56.120969	\N	\N	\N	\N
6	Soybean	Black	Kharif	5.00	Drip	0.90	4.50	2026-11-03 20:15:59.136414	\N	\N	\N	\N
7	Soybean	Black	Kharif	6.00	Drip	0.90	5.40	2026-11-03 20:31:23.382125	\N	\N	\N	\N
8	Wheat	Black	Rabi	40.00	Rainfed	1.37	54.80	2026-11-07 19:54:51.987329	\N	\N	\N	\N
9	Wheat	Black	Rabi	2.00	Drip	1.71	3.42	2026-11-10 19:05:03.916025	\N	\N	\N	\N
10	Soybean	Black	Kharif	11.00	Drip	0.90	9.90	2026-11-14 20:31:46.372223	\N	\N	\N	\N
11	Wheat	Black	Rabi	15.00	Rainfed	1.37	20.55	2026-11-14 20:37:54.067999	\N	\N	\N	\N
12	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 20:42:50.327129	\N	\N	\N	\N
13	Soybean	Black	Kharif	67.00	Drip	0.90	60.30	2026-11-14 20:44:35.371666	\N	\N	\N	\N
14	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 20:45:20.707334	\N	\N	\N	\N
15	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 20:47:02.929193	\N	\N	\N	\N
16	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 20:48:25.156315	\N	\N	\N	\N
17	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 20:55:44.308043	\N	\N	\N	\N
18	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 21:00:17.606921	\N	\N	\N	\N
19	Soybean	Black	Kharif	11.00	Rainfed	0.72	7.92	2026-11-14 21:03:14.203503	\N	\N	\N	\N
20	Soybean	Black	Kharif	54.00	Drip	0.90	48.60	2026-11-15 20:57:05.921737	\N	\N	\N	\N
21	Soybean	Black	Kharif	33.00	Canal	0.81	26.73	2026-11-16 19:43:24.632478	\N	\N	\N	\N
22	Wheat	Black	Rabi	65.00	Drip	1.71	111.15	2026-11-16 19:49:45.999636	\N	\N	\N	\N
23	Soybean	Black	Kharif	55.00	Drip	0.90	49.50	2026-11-17 18:43:15.924684	\N	\N	\N	\N
24	Soybean	Black	Kharif	10.00	Drip	0.43	4.30	2026-11-17 20:18:36.6215	Annual	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	1071.00
25	Soybean	Black	Kharif	1.00	Drip	0.43	0.43	2026-11-17 20:19:56.985201	Annual	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	1071.00
26	Soybean	Black	Kharif	1000.00	Drip	0.43	430.00	2026-11-17 20:20:18.325186	Annual	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	1071.00
27	Soybean	Black	Kharif	10.00	Drip	0.43	4.30	2026-11-17 20:21:11.293558	Annual	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	1071.00
28	Soybean	Black	Kharif	10.00	Rainfed	0.43	4.30	2026-11-17 20:22:20.400158	Annual	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	1071.00
29	Soybean	Black	Kharif	10.00	Drip	0.43	4.30	2026-11-18 19:27:08.674886	Annual	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	1071.00
30	Rice	Alluvial	Kharif	10.00	Canal	1.11	11.10	2026-11-18 19:28:32.965573	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
31	Rice	Alluvial	Kharif	5.00	Canal	1.11	5.55	2026-11-18 19:31:55.19376	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
32	Rice	Alluvial	Kharif	501.00	Drip	1.11	556.11	2026-11-18 20:34:58.028308	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
33	Rice	Alluvial	Kharif	500.00	Drip	1.11	555.00	2026-11-18 20:36:08.182141	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
34	Rice	Alluvial	Kharif	5.00	Canal	1.11	5.55	2026-11-22 21:28:35.824425	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
35	Rice	Alluvial	Kharif	5.00	Canal	1.11	5.55	2026-11-22 21:35:14.79297	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
36	Rice	Alluvial	Kharif	5.00	Canal	1.11	5.55	2026-11-22 21:36:28.982491	Kharif	Agricultural Statistics at a Glance 2024-25, Government of India	2020-21 to 2024-25 average	2732.00
\.


--
-- Name: crop_suitability_suitability_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.crop_suitability_suitability_id_seq', 28, true);


--
-- Name: crop_yield_benchmarks_benchmark_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.crop_yield_benchmarks_benchmark_id_seq', 32, true);


--
-- Name: crops_crop_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.crops_crop_id_seq', 48, true);


--
-- Name: cultivation_costs_cost_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.cultivation_costs_cost_id_seq', 7, true);


--
-- Name: farm_condition_coverage_coverage_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.farm_condition_coverage_coverage_id_seq', 60, true);


--
-- Name: market_prices_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.market_prices_id_seq', 12, true);


--
-- Name: recommendations_recommendation_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.recommendations_recommendation_id_seq', 5, true);


--
-- Name: weather_weather_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.weather_weather_id_seq', 219, true);


--
-- Name: yield_predictions_prediction_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.yield_predictions_prediction_id_seq', 36, true);


--
-- PostgreSQL database dump complete
--

\unrestrict phmj85stXLyKfhQYQWMHwb7Lq5zgvcQL8PzyGlcPzyPycPTeS4WKaXA0nT2QoJw
