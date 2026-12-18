# Interventional Radiology

[Open the calculator site](https://joshdrobert.github.io/ir/). All calculations use the inputs on this page. No account, remote model or server-side computation is required.

## Reproduce the examples

Open index.html, select a measure and choose Try example. Use Start blank before entering new values.

### [Standardized future liver remnant](https://joshdrobert.github.io/ir/#standardized-future-liver-remnant)

Express the planned liver remnant volume as a percentage of estimated total liver volume in adults.

100 × remnant volume ÷ (1267 × body surface area − 794)

Future remnant volume (mL) = 450.0 · Body surface area (m²) = 2.0 → 25.862 %

The denominator estimates liver size from body surface area. Volumetry alone cannot establish functional reserve.

[Magnetic resonance-derived hepatic uptake index improves the identification of patients at risk of severe post-hepatectomy liver failure.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12120443/) · Volumetry equation for FLRV divided by estimated total liver volume, converted to percent.

### [Remnant growth after embolization](https://joshdrobert.github.io/ir/#remnant-growth-after-embolization)

Calculate the average weekly change in standardized future liver remnant after portal vein embolization.

(First follow-up % − baseline %) ÷ elapsed weeks

Pre-embolization standardized remnant (%) = 22.0 · First follow-up standardized remnant (%) = 31.0 · Elapsed time to first scan (weeks) = 4.0 → 2.25 percentage points/week

Use the same standardization for both scans. The original cohort had colorectal liver metastases and small remnants.

[Kinetic growth rate after portal vein embolization predicts posthepatectomy outcomes: toward zero liver-related mortality in patients with colorectal liver metastases and small future liver remnant.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3632508/) · Shindoh et al., kinetic growth rate equation at the first post-embolization assessment.

### [Lung shunt fraction](https://joshdrobert.github.io/ir/#lung-shunt-fraction)

Estimate pulmonary shunting from technetium-99m MAA mapping before radioembolization.

100 × lung counts ÷ (lung counts + liver counts)

Combined lung counts = 65000.0 · Liver counts = 935000.0 → 6.5 %

Use protocol-corrected counts from the same acquisition, not raw counts from one planar view. Segmentation and scatter affect the estimate.

[Planning Arteriography for Yttrium-90 Microsphere Radioembolization.](https://pmc.ncbi.nlm.nih.gov/articles/PMC4640921/) · Planning arteriography paper, percentage lung shunt fraction equation.

### [Relative adrenal CT washout](https://joshdrobert.github.io/ir/#relative-adrenal-ct-washout)

Calculate relative contrast washout of an adrenal lesion at 15 minutes.

100 × (peak HU − delayed HU) ÷ peak HU

Peak enhanced attenuation (HU) = 90.0 · 15-minute delayed attenuation (HU) = 45.0 → 50.0 %

Use matched regions of interest. Low peak attenuation makes the ratio unstable. Washout alone cannot establish benignity.

[Canadian Urological Association guideline: Diagnosis, management, and followup of the incidentally discovered adrenal mass.](https://pmc.ncbi.nlm.nih.gov/articles/PMC9970641/) · Adrenal imaging guideline, relative washout equation with a 15-minute delay.

### Body surface area

180 cm and 80 kg give √(180 × 80 / 3600) = 2 m².

[Source](https://pubmed.ncbi.nlm.nih.gov/3657876/)

## Scope of verification

Example arithmetic and browser behavior are software checks. Clinical performance, usability with practicing physicians and effects on patient outcomes have not been established for this implementation.
