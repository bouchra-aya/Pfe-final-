export interface Indicator {
    code: string;
    name: string;
    dim: string;
    def: string;
    unit: string;
    source: string;
    freq: string;
    level: string;
    threshold: string;
    sdg: string;
  }
  
  export type DimensionKey = 'availability' | 'access' | 'utilization' | 'stability' | 'composite' | 'socio';
  
  export const indicatorData: Record<DimensionKey, Indicator[]> = {
    availability: [
      { code: 'FS-AV-001', name: 'Dietary Energy Supply (DES)', dim: 'Availability', def: 'Average food energy supply per person per day (kcal), calculated from the food balance sheet after accounting for non-food uses, animal feed, and post-harvest losses.', unit: 'kcal/capita/day', source: 'FAO FAOSTAT', freq: 'Annual', level: 'National', threshold: '≥ 2,100 kcal', sdg: 'SDG 2.1.1' },
      { code: 'FS-AV-002', name: 'Food Production Index (FPI)', dim: 'Availability', def: 'Index measuring the relative level of agricultural production in a given year compared to the base period (2014–2016=100). Covers all edible crops and livestock products.', unit: 'Index (2014–16=100)', source: 'MADR / ONSA', freq: 'Annual', level: 'National / Wilaya', threshold: '> 100 (growth)', sdg: 'SDG 2.3.1' },
      { code: 'FS-AV-004', name: 'Cereal Import Dependency Ratio', dim: 'Availability', def: 'The share of cereal food supplies derived from imports as a percentage of total domestic supply. A high ratio indicates vulnerability to international price shocks and supply disruptions.', unit: '% of total supply', source: 'MADR / Customs', freq: 'Annual', level: 'National', threshold: 'Alert > 40%', sdg: 'SDG 2.4.1' },
    ],
    access: [
      { code: 'FS-AC-001', name: 'Food Consumer Price Index (FCPI)', dim: 'Access', def: 'Measures changes in the prices of food items purchased by households over time. Reflects the cost of a representative basket of food goods in urban and rural markets across Algeria.', unit: 'Index (2019=100)', source: 'ONS', freq: 'Monthly', level: 'National / Wilaya', threshold: 'Benchmark 100', sdg: '—' },
      { code: 'FS-AC-002', name: 'Prevalence of Moderate or Severe Food Insecurity (FIES)', dim: 'Access', def: 'Share of the population reporting moderate or severe food insecurity based on the Food Insecurity Experience Scale (FIES). Moderate = uncertainty about obtaining food; Severe = going entire days without eating.', unit: '% of population', source: 'ONS / FAO-FIES', freq: 'Annual', level: 'National / Wilaya', threshold: 'Target < 5%', sdg: 'SDG 2.1.2' },
      { code: 'FS-AC-003', name: 'Food Expenditure Share of Household Budget', dim: 'Access', def: 'The proportion of total household consumption expenditure spent on food. Higher shares (Engel coefficients) indicate greater vulnerability to food price increases among lower-income households.', unit: '% of total expenditure', source: 'ONS ENCDM Survey', freq: '5-yearly', level: 'National / Quintile', threshold: 'Concern > 50%', sdg: '—' },
    ],
    utilization: [
      { code: 'FS-UT-001', name: 'Stunting Prevalence (Children U5)', dim: 'Utilization', def: 'Percentage of children under 5 years with height-for-age below -2 standard deviations of the WHO Child Growth Standards median. Reflects chronic malnutrition and cumulative deprivation.', unit: '% of children U5', source: 'MSPRH / UNICEF MICS', freq: 'Every 5 years', level: 'National / Wilaya', threshold: 'WHO: < 20% moderate', sdg: 'SDG 2.2.1' },
      { code: 'FS-UT-002', name: 'Wasting Prevalence (Children U5)', dim: 'Utilization', def: 'Percentage of children under 5 years with weight-for-height below -2 standard deviations. Indicates acute malnutrition, often linked to recent food deprivation or illness.', unit: '% of children U5', source: 'MSPRH / WHO', freq: 'Annual (sentinel)', level: 'National', threshold: 'WHO: < 5% acceptable', sdg: 'SDG 2.2.2' },
      { code: 'FS-UT-004', name: 'Minimum Dietary Diversity (Women 15–49)', dim: 'Utilization', def: 'Share of women aged 15–49 who consumed foods from at least 5 of 10 defined food groups in the previous 24 hours. Proxy for micronutrient adequacy of the diet.', unit: '% of women 15–49', source: 'MSPRH / UNICEF MICS', freq: 'Every 5 years', level: 'National', threshold: 'Target ≥ 50%', sdg: 'SDG 2.2' },
    ],
    stability: [
      { code: 'FS-ST-001', name: 'Cereal Price Volatility Index', dim: 'Stability', def: 'Coefficient of variation of monthly cereal retail prices (wheat flour, semolina, bread) over a 12-month rolling window. High volatility signals market instability and short-term food access risk.', unit: 'CV (%)', source: 'ONS / Market Monitoring', freq: 'Monthly', level: 'National / Urban', threshold: 'Alert > 10% CV', sdg: '—' },
      { code: 'FS-ST-003', name: 'Standardized Precipitation Index (SPI)', dim: 'Stability', def: 'A normalized drought index measuring rainfall anomalies relative to long-term averages over 3, 6, or 12-month windows. Used to anticipate production shocks in rain-fed agricultural areas.', unit: 'Standardized units', source: 'ONM / ANRH', freq: 'Monthly', level: 'Wilaya / Region', threshold: 'SPI < -1: Moderate drought', sdg: 'SDG 2.4' },
    ],
    composite: [
      { code: 'FS-CI-001', name: 'Composite Food Security Index (CFSI)', dim: 'Composite', def: 'A weighted composite score (0–100) aggregating normalized sub-indices from all four FS dimensions: Availability (25%), Access (30%), Utilization (25%), Stability (20%). Used for national and wilaya-level rankings and trend monitoring.', unit: 'Score 0–100', source: 'FSADW Internal', freq: 'Annual', level: 'National / Wilaya', threshold: '< 50: Concerning', sdg: 'SDG 2 — Aggregate' },
      { code: 'FS-CI-002', name: 'IPC Acute Food Insecurity Phase Classification', dim: 'Composite', def: 'Classification of areas into 5 IPC phases (1: Minimal, 2: Stressed, 3: Crisis, 4: Emergency, 5: Famine) based on convergence of evidence across multiple indicators of food insecurity and acute malnutrition.', unit: 'Phase 1–5', source: 'IPC / WFP / FAO', freq: 'Bi-annual', level: 'Wilaya / Zone', threshold: 'Phase ≥ 3: Alert', sdg: 'SDG 2.1' },
    ],
    socio: [
      { code: 'FS-SO-001', name: 'Poverty Headcount Ratio (National Poverty Line)', dim: 'Socioeconomic', def: 'Percentage of the population living below the national poverty line. A key proxy for structural food access vulnerability at the household level.', unit: '% of population', source: 'ONS / World Bank', freq: 'Annual', level: 'National / Wilaya', threshold: 'Target < 3%', sdg: 'SDG 1.1.1' },
      { code: 'FS-SO-002', name: 'Access to Improved Water Sources', dim: 'Socioeconomic', def: 'Percentage of the population using at least basic drinking water services (safely managed). Clean water access is essential for food utilization and hygiene.', unit: '% of population', source: 'SEAAL / ADE / JMP', freq: 'Annual', level: 'National / Wilaya', threshold: 'Target ≥ 95%', sdg: 'SDG 6.1.1' },
    ],
  };