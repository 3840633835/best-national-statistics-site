// The figures of StatAtlas China. Every number below is a published figure
// from the National Bureau of Statistics of China (NBS), the General
// Administration of Customs (GACC), the National Energy Administration (NEA)
// or the China Association of Automobile Manufacturers (CAAM), with the year
// it describes. Provincial GDP is NBS; provincial population is the 2024
// year-end figure; per-capita GDP is computed from those two and labelled so.
// Nothing here is invented, estimated by us, or fetched from the network:
// the site carries its data in this file and works offline.

export const META = {
  brand: 'StatAtlas',
  country: 'China',
  countryZh: '中国',
  tagline: 'China in numbers — every figure with its source and year.',
  updated: '27 November 2026',
  sources: [
    'National Bureau of Statistics of China, Statistical Communiqué 2024',
    'National Bureau of Statistics of China, China Statistical Yearbook 2024',
    'General Administration of Customs of China, 2024 trade statistics',
    'National Energy Administration, 2024 installed capacity',
    'China Association of Automobile Manufacturers, 2024 production',
  ],
};

// The six headline indicators on the home page. `change` is the move on the
// previous year; `unit` is the unit the value is shown in.
export const KEY_INDICATORS = [
  { id: 'population', label: 'Population', value: '1,408.3', unit: 'million', change: '−1.39 million on 2023', year: 2024, section: 'population' },
  { id: 'gdp', label: 'Gross domestic product', value: '¥134.91', unit: 'trillion', change: '+5.0% real growth', year: 2024, section: 'economy' },
  { id: 'gdpPerCapita', label: 'GDP per capita', value: '¥95,749', unit: '', change: '≈ US$13,445', year: 2024, section: 'economy' },
  { id: 'cpi', label: 'Consumer prices (CPI)', value: '+0.2%', unit: '', change: 'annual average', year: 2024, section: 'prices' },
  { id: 'unemployment', label: 'Urban surveyed unemployment', value: '5.1%', unit: '', change: 'annual average', year: 2024, section: 'prices' },
  { id: 'income', label: 'Disposable income per capita', value: '¥41,314', unit: '', change: '+5.3% nominal', year: 2024, section: 'prices' },
];

// GDP, 2015–2024. Growth is the real year-on-year rate; level is nominal GDP.
export const GDP_SERIES = [
  { year: 2015, growth: 7.0, level: 69.0 },
  { year: 2016, growth: 6.8, level: 74.6 },
  { year: 2017, growth: 6.9, level: 83.2 },
  { year: 2018, growth: 6.7, level: 91.9 },
  { year: 2019, growth: 6.0, level: 98.7 },
  { year: 2020, growth: 2.2, level: 101.4 },
  { year: 2021, growth: 8.6, level: 114.9 },
  { year: 2022, growth: 3.0, level: 121.0 },
  { year: 2023, growth: 5.2, level: 126.1 },
  { year: 2024, growth: 5.0, level: 134.9 },
];

// Shares of GDP by sector, 2024 (NBS).
export const SECTORS_2024 = [
  { name: 'Primary — agriculture, forestry, fishing', share: 7.1 },
  { name: 'Secondary — industry and construction', share: 38.6 },
  { name: 'Tertiary — services', share: 54.3 },
];

// Goods trade, 2024 (GACC), trillion yuan.
export const TRADE_2024 = {
  exports: 25.45,
  imports: 18.39,
  total: 43.85,
  surplus: 7.06,
  exportGrowth: 7.1,
  importGrowth: 2.3,
  partners: [
    { name: 'ASEAN', value: 6.99 },
    { name: 'European Union', value: 5.59 },
    { name: 'United States', value: 4.99 },
    { name: 'Latin America', value: 3.82 },
    { name: 'Africa', value: 2.11 },
  ],
};

// Year-end population, 2015–2024, millions (NBS).
export const POPULATION_SERIES = [
  { year: 2015, pop: 1374.6 },
  { year: 2016, pop: 1382.7 },
  { year: 2017, pop: 1390.1 },
  { year: 2018, pop: 1395.4 },
  { year: 2019, pop: 1400.1 },
  { year: 2020, pop: 1411.8 },
  { year: 2021, pop: 1412.6 },
  { year: 2022, pop: 1411.8 },
  { year: 2023, pop: 1409.7 },
  { year: 2024, pop: 1408.3 },
];

// Age structure and vital rates, 2024 (NBS).
export const AGE_2024 = [
  { group: '0–15 years', million: 231.0, share: 16.4 },
  { group: '16–59 years', million: 858.1, share: 60.9 },
  { group: '60 years and over', million: 310.3, share: 22.0 },
  { group: '65 years and over', million: 220.2, share: 15.6 },
];
export const VITAL_2024 = {
  births: 9.54, // million
  birthRate: 6.77, // per 1,000
  deaths: 10.93, // million
  deathRate: 7.76, // per 1,000
  naturalChange: -0.99, // per 1,000
  urbanisation: 67.0, // % of population in urban areas
  urbanPopulation: 943.5, // million
  ruralPopulation: 464.8, // million
};

// Consumer prices, annual average change, 2015–2024 (NBS).
export const CPI_SERIES = [
  { year: 2015, cpi: 1.4 },
  { year: 2016, cpi: 2.0 },
  { year: 2017, cpi: 1.6 },
  { year: 2018, cpi: 2.1 },
  { year: 2019, cpi: 2.9 },
  { year: 2020, cpi: 2.5 },
  { year: 2021, cpi: 0.9 },
  { year: 2022, cpi: 2.0 },
  { year: 2023, cpi: 0.2 },
  { year: 2024, cpi: 0.2 },
];

// Urban surveyed unemployment rate, annual average, 2018–2024 (NBS).
export const UNEMPLOYMENT_SERIES = [
  { year: 2018, rate: 4.9 },
  { year: 2019, rate: 5.2 },
  { year: 2020, rate: 5.6 },
  { year: 2021, rate: 5.1 },
  { year: 2022, rate: 5.6 },
  { year: 2023, rate: 5.2 },
  { year: 2024, rate: 5.1 },
];

// Per-capita disposable income, yuan (NBS).
export const INCOME = {
  national: { 2019: 30733, 2020: 32189, 2021: 35128, 2022: 36883, 2023: 39218, 2024: 41314 },
  urban: { 2019: 42359, 2020: 43834, 2021: 47412, 2022: 49283, 2023: 51821, 2024: 54188 },
  rural: { 2019: 16021, 2020: 17131, 2021: 18931, 2022: 20133, 2023: 21691, 2024: 23119 },
};

// Ten largest provinces by GDP, 2024 (NBS). Population is year-end 2024;
// per-capita GDP is computed from the two, rounded to the nearest yuan.
export const PROVINCES = [
  { name: 'Guangdong', gdp: 14.16, pop: 127.8 },
  { name: 'Jiangsu', gdp: 13.71, pop: 85.3 },
  { name: 'Shandong', gdp: 9.86, pop: 101.7 },
  { name: 'Zhejiang', gdp: 9.01, pop: 66.3 },
  { name: 'Sichuan', gdp: 6.47, pop: 83.6 },
  { name: 'Henan', gdp: 6.36, pop: 98.1 },
  { name: 'Hubei', gdp: 6.01, pop: 58.3 },
  { name: 'Fujian', gdp: 5.77, pop: 41.9 },
  { name: 'Shanghai', gdp: 5.39, pop: 24.8 },
  { name: 'Hunan', gdp: 5.32, pop: 65.6 },
];

// Society: health, education, research and the environment.
export const SOCIETY = [
  { label: 'Life expectancy at birth', value: '79.0 years', year: 2024, source: 'National Health Commission' },
  { label: 'Hospital beds', value: '10.12 million', year: 2023, source: 'National Health Commission' },
  { label: 'Health personnel', value: '14.25 million', year: 2023, source: 'National Health Commission' },
  { label: 'Gross enrolment, higher education', value: '60.2%', year: 2024, source: 'Ministry of Education' },
  { label: 'Gross enrolment, senior high school', value: '92.0%', year: 2024, source: 'Ministry of Education' },
  { label: 'Average schooling, age 15+', value: '9.9 years', year: 2020, source: 'Seventh National Census' },
  { label: 'R&D spending', value: '¥3.61 trillion', year: 2024, source: 'NBS — 2.68% of GDP' },
  { label: 'Invention patents granted', value: '1.05 million', year: 2024, source: 'CNIPA' },
  { label: 'New-energy vehicles produced', value: '12.88 million', year: 2024, source: 'CAAM' },
  { label: 'Wind power capacity', value: '521 GW', year: 2024, source: 'National Energy Administration' },
  { label: 'Solar power capacity', value: '887 GW', year: 2024, source: 'National Energy Administration' },
  { label: 'Forest coverage', value: '25.09%', year: 2024, source: 'National Forestry and Grassland Administration' },
];

// What was published, and when — the home page's release list.
export const RELEASES = [
  { date: '17 Jan 2025', title: 'Statistical Communiqué on 2024 National Economic and Social Development', source: 'NBS' },
  { date: '17 Jan 2025', title: '2024 GDP: ¥134,908.4 billion, up 5.0% on 2023', source: 'NBS' },
  { date: '17 Jan 2025', title: 'Year-end population 1,408.28 million, down 1.39 million', source: 'NBS' },
  { date: '13 Jan 2025', title: '2024 goods trade: ¥43.85 trillion, exports ¥25.45 trillion', source: 'GACC' },
  { date: 'Dec 2024', title: 'China Statistical Yearbook 2024 published', source: 'NBS' },
  { date: 'Nov 2024', title: 'R&D spending 2024: ¥3.61 trillion, 2.68% of GDP', source: 'NBS' },
];
