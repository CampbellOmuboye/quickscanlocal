# UC 02 – Edit Technical Assets Data with Costs

This document outlines the key technical and economic assumptions used for calculations within the Hydrogen Hub Quickscan application.

## 1. Electrolyzer (Alkaline)

- **CAPEX**: €3,000.00 per kW installed
- **OPEX**: 2% of CAPEX per year
- **Efficiency**: 56 kWh/kg-H₂
- **O₂ production**: 8 kg-O₂ per kg-H₂
- **Heat production**: 19% of power used by electrolyzer (BOL)
- **Load**: 4500 FLH per year

## 2. Additional Equipment

### 2.1 Pipeline

- **Pipeline CAPEX**: €1,000,000 per km installed
- **Pipeline OPEX**: 3% of CAPEX per year

### 2.2 Storage

- **Storage CAPEX (200 bar)**: €500,000 per ton-H₂
- **Storage CAPEX (700 bar)**: not specified
- **Storage OPEX**: 3% of CAPEX per year
- **Compression energy (10 → 200 bar)**: 2 kWh/kg-H₂
- **Storage utilization**: 300 cycles per year
- **Storage sizing**: 0.50% of yearly H₂ production

### 2.3 Balance of Plant (BoP)

- **BoP CAPEX**: €500.00 per kW electrolyzer
- **BoP CAPEX (mobility)**: not specified
- **BoP OPEX**: 3% of CAPEX per year

## 3. Chemical Properties

### 3.1 Hydrogen

- **LHV (mass)**: 33.33 kWh/kg
- **LHV (volume)**: 3.00 kWh/Nm³
- **Density @ 1 bar**: 0.0899 kg/Nm³
- **Density @ ambient T = 25°C**: (same as above unless specified)
- **Density @ 200 bar**: 7.98 kg/m³
- **Density @ 700 bar**: 24 kg/m³

### 3.2 CO₂ Emissions

- **Gray hydrogen CO₂ emissions**: 1.1 kg CO₂ per Nm³ gray H₂

## 4. Natural Gas

- **LHV (pure methane)**: 13.9 kWh/kg
- **LHV (NL gas grid)**: 8.8 kWh/Nm³
- **Density**: 0.72 kg/Nm³
- **CO₂ emissions**: 1.78 kg CO₂ per Nm³ NG

## 5. Mobility

### 5.1 Hydrogen Consumption

- **Light-duty vehicles (LDV)**: 0.8 kg-H₂ per 100 km
- **Medium/heavy-duty vehicles (MHDV)**: 8 kg-H₂ per 100 km

### 5.2 Compression (Mobility)

- **Compression energy (10 → 700 bar)**: 5 kWh/kg-H₂
- **Storage utilization**: 300 cycles/year
- **Storage sizing**: 1.00% of yearly H₂ production

## 6. Economics and Cost Data

- **Tax rate**: 25.8% of EBIT
- **Lifetime**: 10 years
- **Discount rate (hurdle rate)**: 7.5%
