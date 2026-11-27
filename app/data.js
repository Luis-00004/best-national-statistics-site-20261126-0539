// Nusantara Data — the numbers. Every figure names its source and year in the
// views that show it. Main sources: BPS (Statistics Indonesia), World Bank WDI,
// UN Population Division. Figures below were checked against BPS releases in
// November 2026; where two official series differ (e.g. BPS vs UN population),
// the site says which series it uses.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// National headline series, 2020-2024.
export const NATIONAL = {
  // Population, millions. BPS projection from the 2020 Census (2020 is the census count).
  population: { 2020: 270.20, 2021: 272.70, 2022: 275.77, 2023: 278.70, 2024: 281.60 },
  // Population growth, % per year (BPS projection).
  popGrowth: { 2020: 1.25, 2021: 0.93, 2022: 1.13, 2023: 1.06, 2024: 1.04 },
  // Real GDP growth, % year on year (BPS national accounts).
  gdpGrowth: { 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  // Nominal GDP, trillion rupiah (BPS).
  gdpNominal: { 2020: 15443, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
  // GDP per capita, US dollars (BPS / Ministry of Finance release).
  gdpPerCapita: { 2020: 3896, 2021: 4349, 2022: 4784, 2023: 4885, 2024: 4960 },
  // Consumer-price inflation, December year on year, % (BPS CPI).
  inflation: { 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  // Poverty rate, % of population, September (BPS Susenas).
  poverty: { 2020: 9.78, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
  // Open unemployment rate, % of labour force, August (BPS Sakernas).
  unemployment: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  // Life expectancy at birth, years (BPS).
  lifeExpectancy: { 2020: 71.94, 2021: 72.12, 2022: 72.63, 2023: 73.93, 2024: 74.15 },
  // Adult literacy rate, % age 15+ (World Bank WDI; latest published year 2020).
  literacy: 96.0,
};

// Age structure, 2024, % of population (UN World Population Prospects 2024).
export const AGE_STRUCTURE = [
  { group: 'Ages 0–14', share: 24.6 },
  { group: 'Ages 15–64', share: 68.1 },
  { group: 'Ages 65+', share: 7.3 },
];

// GDP by industry, % of nominal GDP, 2024 (BPS national accounts).
export const SECTORS_2024 = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.1 },
  { name: 'Transport & storage', share: 5.9 },
  { name: 'Information & communication', share: 4.5 },
  { name: 'Financial & insurance', share: 4.3 },
  { name: 'Real estate', share: 2.8 },
  { name: 'All other services', share: 20.4 },
];

// Foreign trade, billion US dollars (BPS, 2024).
export const TRADE_2024 = { exports: 264.7, imports: 233.7, surplus: 31.0 };

// School enrolment, gross, % (World Bank WDI).
export const EDUCATION = [
  { level: 'Primary school', rate: 100.0, year: 2024 },
  { level: 'Secondary school', rate: 98.8, year: 2024 },
  { level: 'Tertiary (university)', rate: 44.9, year: 2023 },
  { level: 'Adult literacy (age 15+)', rate: 96.0, year: 2020 },
  { level: 'Youth literacy (age 15–24)', rate: 99.7, year: 2022 },
];

// Provinces: population mid-2024 in millions and land area in km² (BPS, via the
// Statistical Yearbook of Indonesia 2025). Density is computed at render time.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop: 5.55, area: 57880 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15.59, area: 72461 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 5.84, area: 42012 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6.97, area: 87024 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', pop: 2.28, area: 8201 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatra', pop: 3.72, area: 50058 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 8.84, area: 91592 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', pop: 1.51, area: 16424 },
  { name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', pop: 2.12, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9.28, area: 34623 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 12.43, area: 9662 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.68, area: 664 },
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 50.35, area: 35378 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37.89, area: 32800 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', pop: 3.76, area: 3133 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41.81, area: 47803 },
  { name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', pop: 4.41, area: 5780 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Bali & Nusa Tenggara', pop: 5.66, area: 18572 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Bali & Nusa Tenggara', pop: 5.66, area: 48718 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', pop: 5.80, area: 147307 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', pop: 2.81, area: 153564 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', pop: 4.33, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', pop: 3.96, area: 127346 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', pop: 0.73, area: 72012 },
  { name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', pop: 2.72, area: 13852 },
  { name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', pop: 3.10, area: 61841 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9.46, area: 46717 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', pop: 2.84, area: 38067 },
  { name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', pop: 1.22, area: 11257 },
  { name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', pop: 1.57, area: 16787 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku', pop: 1.99, area: 46914 },
  { name: 'North Maluku', capital: 'Sofifi', island: 'Maluku', pop: 1.43, area: 31982 },
  { name: 'West Papua', capital: 'Manokwari', island: 'Papua', pop: 0.59, area: 102594 },
  { name: 'Southwest Papua', capital: 'Sorong', island: 'Papua', pop: 0.62, area: 39167 },
  { name: 'Central Papua', capital: 'Nabire', island: 'Papua', pop: 1.40, area: 66033 },
  { name: 'Highland Papua', capital: 'Wamena', island: 'Papua', pop: 1.47, area: 51213 },
  { name: 'South Papua', capital: 'Merauke', island: 'Papua', pop: 0.54, area: 117849 },
  { name: 'Papua', capital: 'Jayapura', island: 'Papua', pop: 1.10, area: 82043 },
];

export const ISLANDS = ['All', 'Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'];

// Helpers shared by the views.
export function density(p) { return (p.pop * 1e6) / p.area; }
export function totalPop() { return PROVINCES.reduce((s, p) => s + p.pop, 0); }
export function fmtMillions(v) { return v.toFixed(2) + ' m'; }
export function fmtInt(v) { return Math.round(v).toLocaleString('en-US'); }
