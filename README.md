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

## Additional methods

### [Albumin–bilirubin score](albi/)

0.66 × log₁₀(bilirubin) − 0.085 × albumin

Reproduce the example with Total bilirubin (µmol/L) = 20, Albumin (g/L) = 40. Expected output -2.541 ALBI.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC6219966/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC11576413/)

### [AST to platelet ratio](apri/)

100 × (AST / upper limit) / platelets

Reproduce the example with AST (U/L) = 60, AST upper limit (U/L) = 40, Platelets (10⁹/L) = 150. Expected output 1 APRI.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC3314885/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10499853/)

### [Fibrosis index](fib4/)

Age × AST / (platelets × √ALT)

Reproduce the example with Age (years) = 60, AST (U/L) = 50, Platelets (10⁹/L) = 150, ALT (U/L) = 64. Expected output 2.5 FIB-4.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC4387271/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10106601/)

### [Tumor burden score](tumor-burden/)

√(maximum diameter² + tumor count²)

Reproduce the example with Largest diameter (cm) = 4, Number of tumors = 3. Expected output 5 TBS.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC12731225/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10449870/)

### [Platelet to spleen ratio](platelet-spleen/)

Platelets in 10⁹/L / splenic diameter in mm

Reproduce the example with Platelets (10⁹/L) = 150, Spleen diameter (mm) = 125. Expected output 1.2 (10⁹/L)/mm.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC11384355/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC12946649/)

### [Liver–spleen attenuation](liver-spleen/)

Mean liver HU − mean spleen HU

Reproduce the example with Mean liver attenuation (HU) = 42, Mean spleen attenuation (HU) = 54. Expected output -12 HU.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC4064084/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC6223150/)

### [Absolute adrenal washout](absolute-washout/)

100 × (enhanced − delayed) / (enhanced − unenhanced)

Reproduce the example with Unenhanced (HU) = 20, Peak enhanced (HU) = 100, Delayed at 15 min (HU) = 44. Expected output 70 %.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC6349247/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC5236029/)

### [Target lesion change](target-change/)

100 × (follow-up sum − baseline sum) / baseline sum

Reproduce the example with Baseline sum (mm) = 120, Follow-up sum (mm) = 84. Expected output -30 %.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC8183261/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC6494357/)

### [Volume doubling time](doubling/)

Days × ln(2) / ln(follow-up volume / initial volume)

Reproduce the example with Initial volume (mL) = 15, Follow-up volume (mL) = 30, Elapsed days = 90. Expected output 90 days.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC8082461/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC4669107/)

### [Coil packing density](packing/)

100 × total coil volume / aneurysm volume

Reproduce the example with Total coil volume (mm³) = 50, Aneurysm volume (mm³) = 200. Expected output 25 %.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC8119172/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC2614357/)

### [Hepatic venous pressure gradient](hvpg/)

Mean wedged pressure − mean free pressure

Reproduce the example with Mean wedged pressure (mmHg) = 18, Mean free pressure (mmHg) = 6. Expected output 12 mmHg.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC8043695/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/)
