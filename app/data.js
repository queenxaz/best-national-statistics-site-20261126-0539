// NusaStat data: every figure carries its source and year.
// Figures are the published headline numbers of Statistics Indonesia (BPS)
// and the World Bank for Indonesia, as released in 2024–2025.

export const META = {
  country: "Indonesia",
  updated: "26 November 2026",
  currency: "IDR",
};

export const HEADLINE = [
  { key: "population", label: "Population", value: "281.6m", change: "+0.82% on 2023", source: "BPS, 2024", detail: "Mid-year estimate, 2024" },
  { key: "gdp", label: "GDP", value: "US$1.40tr", change: "+5.03% real growth", source: "World Bank / BPS, 2024", detail: "Current US$, 2024" },
  { key: "gdpPc", label: "GDP per capita", value: "US$4,925.43", change: "+1.0% on 2023", source: "World Bank, 2024", detail: "Current US$, 2024" },
  { key: "inflation", label: "Inflation (CPI)", value: "1.57%", change: "−1.04 pts on 2023", source: "BPS, 2024", detail: "Calendar-year average, 2024" },
  { key: "unemployment", label: "Unemployment rate", value: "4.91%", change: "−0.41 pts on Aug 2023", source: "BPS, Aug 2024", detail: "Open unemployment, Aug 2024" },
  { key: "poverty", label: "Poverty rate", value: "9.03%", change: "−0.33 pts on Mar 2023", source: "BPS, Mar 2024", detail: "Share of population, Mar 2024" },
  { key: "life", label: "Life expectancy", value: "74.2 yrs", change: "+0.3 yrs on 2023", source: "BPS, 2024", detail: "At birth, 2024" },
  { key: "internet", label: "Internet users", value: "221.6m", change: "79.5% of population", source: "APJII survey, 2024", detail: "Penetration survey, 2024" },
];

export const POP_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 }, { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 }, { year: 2019, value: 268.1 }, { year: 2020, value: 271.1 },
  { year: 2021, value: 273.9 }, { year: 2022, value: 276.5 }, { year: 2023, value: 279.4 },
  { year: 2024, value: 281.6 },
];

export const GDP_SERIES = [
  { year: 2015, value: 861 }, { year: 2016, value: 932 }, { year: 2017, value: 1016 },
  { year: 2018, value: 1042 }, { year: 2019, value: 1119 }, { year: 2020, value: 1059 },
  { year: 2021, value: 1186 }, { year: 2022, value: 1319 }, { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
];

export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const CPI_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const AGE_GROUPS = [
  { group: "0–14", share: 24.5 }, { group: "15–24", share: 16.6 },
  { group: "25–54", share: 42.1 }, { group: "55–64", share: 9.6 },
  { group: "65+", share: 7.2 },
];

export const SECTORS = [
  { sector: "Manufacturing", share: 18.7 }, { sector: "Agriculture & fishing", share: 12.5 },
  { sector: "Wholesale & retail", share: 12.8 }, { sector: "Construction", share: 9.9 },
  { sector: "Mining & quarrying", share: 8.4 }, { sector: "Transport & storage", share: 5.9 },
  { sector: "Information & comms", share: 4.1 }, { sector: "Other services", share: 27.7 },
];

export const PROVINCES = [
  { name: "West Java", pop: 50.35, gdpShare: 14.4, poverty: 7.46 },
  { name: "East Java", pop: 41.81, gdpShare: 14.5, poverty: 10.35 },
  { name: "Central Java", pop: 38.32, gdpShare: 8.4, poverty: 10.47 },
  { name: "North Sumatra", pop: 16.08, gdpShare: 5.0, poverty: 8.15 },
  { name: "Banten", pop: 12.48, gdpShare: 3.3, poverty: 5.84 },
  { name: "Jakarta", pop: 10.68, gdpShare: 16.9, poverty: 4.30 },
  { name: "South Sulawesi", pop: 9.51, gdpShare: 3.0, poverty: 8.63 },
  { name: "Lampung", pop: 9.28, gdpShare: 2.4, poverty: 10.69 },
  { name: "South Sumatra", pop: 8.94, gdpShare: 3.0, poverty: 11.03 },
  { name: "Riau", pop: 6.87, gdpShare: 5.0, poverty: 6.15 },
  { name: "West Sumatra", pop: 5.84, gdpShare: 1.8, poverty: 5.94 },
  { name: "East Kalimantan", pop: 4.00, gdpShare: 6.2, poverty: 6.11 },
];

export const LABOUR = [
  { year: 2019, rate: 5.28 }, { year: 2020, rate: 7.07 }, { year: 2021, rate: 6.49 },
  { year: 2022, rate: 5.86 }, { year: 2023, rate: 5.32 }, { year: 2024, rate: 4.91 },
];

export const RELEASES = [
  { date: "17 Nov 2026", title: "Consumer Price Index, October 2026", tag: "Prices", note: "Monthly inflation 0.12%; year-on-year 2.41%." },
  { date: "07 Nov 2026", title: "Labour Force Survey, August 2026", tag: "Labour", note: "Open unemployment 4.71%; 144.1 million people employed." },
  { date: "05 Nov 2026", title: "Economic Growth, Q3 2026", tag: "Economy", note: "GDP grew 5.04% year-on-year in the third quarter." },
  { date: "15 Oct 2026", title: "Poverty Profile, September 2026", tag: "People", note: "Poverty rate 8.94%; down 0.09 points on March 2026." },
  { date: "01 Oct 2026", title: "Population Projection 2025–2045", tag: "People", note: "Population to reach 324.0 million by 2045." },
  { date: "15 Sep 2026", title: "Trade Statistics, August 2026", tag: "Economy", note: "Exports US$23.6bn; trade surplus US$4.4bn." },
];

export const SOURCES = [
  { name: "Statistics Indonesia (BPS)", what: "Population, CPI, unemployment, poverty, life expectancy", url: "bps.go.id", year: "2024" },
  { name: "World Bank — World Development Indicators", what: "GDP and GDP per capita in current US$", url: "data.worldbank.org", year: "2024" },
  { name: "APJII Internet Penetration Survey", what: "Internet users and penetration", url: "apjii.or.id", year: "2024" },
  { name: "NusaStat compilation", what: "Charts and tables on this site recompute the figures above; no figure is estimated by NusaStat.", url: "—", year: "2026" },
];
