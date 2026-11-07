---
type: source
cite_key: torabimonfared2021-tungsten-filament-humidity-sensor
title: "Fluorescent lamp tungsten filament thermionic emission gun as a novel humidity optical sensor"
authors: [Torabi-Monfared H, Sherafat L, Doroodmand MM, Eshghi F]
year: 2021
publication: "Scientific Reports 11: 18103"
doi: 10.1038/s41598-021-97688-4
access_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8438020/
retrieval_date: "2026-11-03"
source_type: peer-reviewed
evidence_tier: A
license: "CC BY"
raw_path: /Users/kmfp/hmi-evidence-deposits/deposits/SRC-torabimonfared2021-tungsten-filament-humidity-sensor/10.1038_s41598-021-97688-4.pdf
raw_sha256: "2d94dc3f13f860c98d572b6d8a4528f7857e55b20556d2a73794cacaf17a9f53"
metals: [W]
ingredients: []
products: []
matrices: [humid air]
jurisdictions: []
near_duplicates: []
sample_n: null
sample_population: "Laboratory humidity sensor fabricated from a fluorescent lamp tungsten filament; calibrated over 2 to 98 percent relative humidity; real-sample validation on urban tunnel air, laboratory air, and automobile exhaust"
evidence_fitness:
  supports: [analytical-sensor-context, tungsten-surface-chemistry]
  does_not_support: [dietary-exposure, food-occurrence, toxicity, regulatory-limit]
updated: 2026-11-07
ingest: HMI-METAL-INGEST-1
---

# Torabi-Monfared et al. 2021: Tungsten filament thermionic emission as a humidity optical sensor

## Overview

Torabi-Monfared and colleagues at Shiraz University (Iran) fabricated a novel optical relative humidity (RH) sensor by exploiting the thermionic emission of a tungsten filament extracted from a standard fluorescent lamp. The filament was housed in a closed cylindrical cell under reduced pressure and an applied alternating current voltage; a CCD camera recorded the blue component of the thermionic radiation as the analytical signal. The sensing mechanism relies on the chemical reaction of water vapor with the tungsten surface to form hydrated tungsten trioxide (WO3 x H2O), confirmed by Fourier transform infrared spectrometry and X-ray diffraction. The paper concerns sensor fabrication and performance characterization, not tungsten exposure via food or any dietary pathway. It carries no occurrence data, no toxicological endpoints, and no regulatory limits for tungsten.

## Study design

The study is a laboratory instrumentation paper describing the design, optimization, calibration, and validation of an optical RH sensor. All experiments were conducted at the Department of Chemistry, College of Sciences, Shiraz University, Shiraz, Iran. The analyte is atmospheric water vapor expressed as percent relative humidity. Tungsten is the sensor material, not the analyte being quantified. The experimental workflow proceeded in four stages: (1) optimization of sensor parameters by one-at-a-time variation of electrical potential, system pressure, filament length, argon flow rate, and water-container temperature; (2) characterization of tungsten surface chemistry before and after humidity exposure by FT-IR and XRD; (3) construction of a calibration curve over 2 to 98 percent RH; and (4) real-sample analysis of environmental gas specimens collected in plastic balloons. The paper reports no field sampling, no food matrices, and no biological specimens.

## Analytes measured

The sole analyte is water vapor, quantified as relative humidity (percent RH, 0 to 100 scale). The blue component of the RGB output from a CCD camera was selected as the optimal analytical signal based on optimization experiments comparing red, green, and blue components and their linear combinations (R+G, R+B, G+B). Secondary characterization targeted the tungsten surface chemistry: FT-IR identified WO3 x H2O formation via O-W-O bending bands at 440 to 475 and 1050 inverse centimeters, and XRD confirmed the product as WO3 x H2O with x equal to 1 or 2. Neither FT-IR nor XRD data are used to quantify tungsten concentrations.

## Key numbers

The following values are drawn directly from the paper text and figures.

**Calibration and linear range (Figure 9, text):**
- Detection range: 2 to 98 percent RH
- Calibration equation: B = 20613 x (RH) + 149100, where B is the blue component sum (R2 = 0.9964, n = 3 independent analyses at each RH level)
- Conditions: applied voltage 110 plus or minus 1 V (AC, vs. GND), pressure 25 to 30 torr, temperature 40 to 45 degrees Celsius

**Limit of detection:**
- Estimated LOD less than 5.0 percent RH; paper states the value was more precisely estimated at approximately 0.5 percent RH by t-statistic method

**Response and recovery (text, calibration section):**
- Response time (t90): maximum 4.5 s
- Recovery time (t90): maximum 5.0 s

**Hysteresis (Figure 10, text):**
- Maximum hysteresis less than 4.18 percent (n = 2), determined from sequential introduction of 20 and 80 percent RH, applied voltage 110 plus or minus 1 V, pressure 25 to 30 torr, temperature 40 to 45 degrees Celsius

**Repeatability and reproducibility:**
- Relative standard deviation (RSD) at 45 to 50 percent RH: 4.18 percent (n = 5 replicates, optical imaging method)
- RSD over five RH standard solutions with at least five replicates each: 6.05 percent (n = 3 runs)

**Real-sample agreement (text):**
- Maximum relative error versus ISO-9001 reference RH probe: plus or minus 2.31 percent

**Optimized sensor parameters (text, optimization section):**
- Filament length: 6.00 plus or minus 0.01 mm
- Applied AC electrical potential: 110 plus or minus 1 V (vs. GND); range evaluated 10 to 220 plus or minus 1 V
- System pressure: 25 to 30 torr; range evaluated 10 to 90 torr
- Argon carrier gas flow rate: 5.00 plus or minus 0.03 mL per min; range evaluated not specified in text
- Water-container temperature: 40 to 45 degrees Celsius (sensitivity plateau 30 to 35 degrees Celsius)
- Filament diameter: 3.50 plus or minus 0.03 mm; electrical resistivity 2.0 plus or minus 0.1 ohm per cm

**Comparative sensor performance (Table 1):**
The paper reports a comparison with five published RH sensors:
- Hydrogel poly-hydroxymethyl methacrylate optical fiber sensor: LDR 10 to 100 percent RH, response 90.00 s
- Highly porous nanostructured titanium dioxide thin film: LDR 13 to 71 percent RH, response 0.27 s
- Co-polyaniline nanocomposite spin-coated film with He-Ne laser: LDR 20 to 95 percent RH, response 8.00 s
- Layer-by-layer self-assembled WS2 coated with poly-glutamic acid and poly-lysine: LDR 20 to 90 percent RH, response 0.40 s
- Fabry-Perot interferometric optical fiber with Nafion coating: LDR 22 to 80 percent RH, response 0.24 s
- This work (thermionic emission of tungsten): LDR 2 to 98 percent RH, response less than or equal to 5 s

## Methods

**Reagents and materials.** The tungsten filament (3.50 plus or minus 0.03 mm diameter, electrical resistivity 2.0 plus or minus 0.1 ohm per cm) was purchased from Fras Tungsten Company, Shiraz, Iran. Triply distilled water (conductivity 0.05 microsiemens per cm) was used for the humidity standard solutions. Argon carrier gas purity was 99.99997 percent. A solution of 5.0 plus or minus 0.1 mL of automobile exhaust gas from a standard vehicle (Pars Khodro, Class 56.080 2017, Tehran, Iran) was used to test interference. A reference humidity probe (GCH-2018, ISO-9001, CE, EU) standardized all RH measurements continuously.

**Sensor cell.** The tungsten filament was enclosed in a closed cylindrical plastic container connected to an argon gas line, a vacuum pump (VP280, 283.0 L/min, dual stage, Germany), and a CCD camera via a cylindrical mirror light pipe. A piezoelectric humidifier (Dyson Pure Humidify and Cool Ph01, 12.0 V, Direct Current, DC, China) introduced water vapor by bubbling argon through water at a fixed flow rate controlled by a mass flow controller (GE50A01503RMV020, Brooks, Germany). System pressure was monitored and controlled by a vacuum pump and pressure sensor.

**Operating procedure.** Before analysis, argon was purged through the analyzing volume at 5.0 mL/min for 2.0 min to displace oxygen. Pressure was then set to 25 to 30 torr. AC electrical potential of 110 plus or minus 1 V (AC, vs. GND) was applied to the filament and held at steady state for 2.0 min to confirm thermal stability. The humidity standard was introduced at a fixed RH, simultaneously standardizing by the reference probe. After analysis, the electrical power supply, humidity system, and valves were switched off sequentially. Memory effect was eliminated by operating the vacuum processor for 3.0 min.

**Real-sample analysis.** Real gaseous specimens (urban tunnel air, laboratory air, automobile exhaust) were collected in a plastic balloon (30.0 mL) using a membrane pump (Tornado AC5580, 12 V DC, 150 psi, China) and introduced to the sensor cell at a flow rate of 2.00 plus or minus 0.08 mL/min for 1.0 min. Memory effect from the previous analysis was eliminated before each measurement by the standard procedure.

**Optimization.** A one-at-a-time method varied red, green, and blue RGB components (and their linear combinations R+G, R+B, G+B), filament length (2.00 to 8.00 plus or minus 0.01 mm), applied electrical potential (10 to 250 plus or minus 1 V), system pressure (10 to 90 torr), and argon flow rate (at standard RH 40 to 45 percent) independently. Uncertainty at each datum was the standard deviation across at least three replicate analyses; each datum in figures is the average of three independent analyses.

**Surface characterization.** FT-IR spectra were acquired on a Testscan Shimadzu FTIR 8000 series instrument. For FT-IR, the used tungsten filament was dry-ground in a mortar, pressed into KBr pellets, and analyzed. XRD patterns were collected on an AXS Bruker diffractometer (US). Thermodynamic evaluation of the W plus 2H2O reaction to WO3 plus 2H2 (activation energy 132.7 plus or minus 1.1 kJ/mol) was derived from prior chemical physics literature cited in the paper, not measured directly in this study.

**Selectivity and interference.** The sensor was exposed at room temperature to at least 100-fold excess of CO, CO2, N2, Ar, He, H2, and volatile organic compounds including absolute ethanol, diethyl methyl ether, and acetone (Merck or Flucka, greater than 95 percent purity), as well as acetylene, bus exhaust, and car exhaust. No significant response or change in the blue parameter was observed for any foreign species relative to the H2O signal.

## Instrument

- **Primary detector:** CCD camera (UOP0600CS, USB 3.0, Microscope Biological C Mount Microscope Camera, 6.0 Megapixel, China); 5.0 cm diameter, 22.0 cm height cylindrical mirror light pipe (MLP, 1415-RP, China)
- **Applied potential control:** Analog Digital Analog Converter ADC/DAC (PCF8591 8-Bit), read relay 5.0 V DC (analog device, China); Variac transformer 110 to 240 V AC (single phase, digital display, Pars Technique, China)
- **FT-IR spectrometer:** Testscan Shimadzu FTIR 8000 series (Shimadzu, Japan)
- **XRD diffractometer:** AXS Bruker (Bruker, US)
- **Pressure control:** Vacuum pump VP280, 283.0 L/min, dual stage, Germany; reference vacuum meter (Sunshine Instruments Coimbatore, Tamil Nadu, India)
- **Flow control:** Mass flow controller GE50A01503RMV020, Brooks, Germany
- **Humidity reference:** GCH-2018 (ISO-9001, CE, EU)

## Limit of detection and limit of quantification

The limit of detection was defined as three times the standard deviation of the blank relative to the calibration sensitivity. The paper states the LOD was estimated at less than 5.0 percent RH and that more precise evaluation by t-statistic gave a value of approximately 0.5 percent RH. This calculation was based on the thermionic emission conditions within the system; the paper acknowledges that the hard industrial conditions of the system made it impossible to measure the exact value directly.

The limit of quantification is not explicitly reported in the paper.

## Recovery and reference standards

No certified reference material (CRM) was used; CRM use is not applicable for a humidity sensor validated against an ISO-9001 reference RH probe. Recovery-equivalent performance was assessed by comparing sensor readings with the reference probe across real environmental gas samples. The maximum relative error between the sensor output and the reference probe was plus or minus 2.31 percent, covering urban tunnel air, laboratory air, and automobile exhaust.

## Regulatory context

The paper reports no regulatory limits for tungsten, water vapor, or any other substance. No national or international standards for tungsten in food, ambient air, or any consumable matrix are cited or evaluated. The paper is purely an analytical sensor development study.

## Evidence fitness

This source supports only analytical sensor context. It demonstrates that tungsten metal reacts with water vapor to form hydrated tungsten trioxide and that this reaction can be exploited for optical humidity sensing. It does not support any claim about tungsten concentrations in food, dietary tungsten exposure, tungsten toxicity to humans or animals, or any regulatory threshold for tungsten. The source is indexed here because the wiki tracks tungsten as an analyte, but the paper's subject matter is water vapor measurement, not tungsten occurrence or toxicity.

## Limitations

The paper reports no concentration data for tungsten in any food, biological, or environmental matrix. All numerical results pertain to relative humidity measurement performance. The tungsten surface undergoes irreversible chemical transformation to WO3 x H2O during sensing, which the authors address through the memory-effect elimination procedure; the long-term reusability of the sensor surface is not evaluated beyond five RH standard solution cycles. The sensitivity was not compared with an independent analytical method. The paper does not discuss whether the tungsten filament leaches detectable tungsten into the analyzed gas stream.

## Related evidence

- [[metals/tungsten]]
