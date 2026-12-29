---
id: nmr
title: NMR spectroscopy
short: NMR spectroscopy
ref: 3.3.15
level: Year 2
papers: 2, 3
blurb: Carbon-13 and proton NMR, chemical shift, integration and splitting.
---
NMR shows the **environments** of ~^{13}C~ or ~^{1}H~ atoms in a molecule. An environment is decided by everything the atom is attached to.

## The basics
- **Chemical shift, δ,** is measured in ppm relative to a standard and depends on the environment. Atoms near an electronegative atom have a higher shift.
- **TMS**, tetramethylsilane, ~Si(CH3)4~, is the standard at δ = 0.

TMS is used because it:
- gives a **single, strong peak**, since its 12 protons (or 4 carbons) are equivalent
- has a peak away from almost all others
- is **inert** and non-toxic
- has a **low boiling point**, so it's easy to remove

Solvents must not contain ~^{1}H~, because it would give its own peak. Use ~CDCl3~, ~D2O~ or ~CCl4~.

## Carbon-13 NMR
The **number of peaks equals the number of carbon environments**. ~^{13}C~ spectra are simpler than ~^{1}H~ spectra, and there's no splitting to interpret.

::: worked Count the environments
- Propan-1-ol, ~CH3CH2CH2OH~: 3 peaks
- Propan-2-ol, ~CH3CH(OH)CH3~: 2 peaks, because the two ~CH3~ groups are equivalent
- Propanone, ~CH3COCH3~: 2 peaks
:::

| Carbon environment | δ / ppm |
|---|---|
| C–C | 5–40 |
| C–Cl or C–Br | 10–70 |
| C–C=O | 20–50 |
| C–N | 25–60 |
| C–O (alcohols, ethers, esters) | 50–90 |
| C=C | 90–150 |
| Benzene ring | 110–160 |
| C=O (esters, acids, amides) | 160–185 |
| C=O (aldehydes, ketones) | 190–220 |

## Proton NMR
A ~^{1}H~ spectrum gives you **four** pieces of information:

| Feature | Tells you |
|---|---|
| Number of peaks | How many different hydrogen environments |
| Chemical shift | What type of environment |
| **Integration** (area ratio) | The ratio of hydrogens in each environment |
| **Splitting** | How many hydrogens are on the **adjacent** carbon |

### The n + 1 rule
A signal is split into **n + 1** peaks, where n is the number of hydrogens on adjacent carbons that aren't equivalent to the ones being measured.

| Hydrogens next door | Signal | Ratio |
|---|---|---|
| 0 | Singlet | 1 |
| 1 | Doublet | 1 : 1 |
| 2 | Triplet | 1 : 2 : 1 |
| 3 | Quartet | 1 : 3 : 3 : 1 |

Hydrogens on O or N usually show as singlets, and don't split others.

::: key A pattern worth spotting
A **triplet of 3H and a quartet of 2H** together mean an ethyl group, ~-CH2CH3~.
:::

[[fig:nmr]] The proton NMR spectrum of ethyl ethanoate.

::: worked Reading the spectrum above
- δ 1.3, triplet, 3H: ~CH3~ next to a ~CH2~
- δ 2.0, singlet, 3H: ~CH3~ with no hydrogens next door, beside C=O
- δ 4.1, quartet, 2H: ~CH2~ next to a ~CH3~, bonded to O

Together these give ~CH3COOCH2CH3~.
:::

| Proton environment | δ / ppm |
|---|---|
| ROH | 0.5–5.0 |
| ~RCH3~ | 0.7–1.2 |
| ~R2CH2~ | 1.2–1.4 |
| ~R3CH~ | 1.4–1.6 |
| H–C–C=O | 2.1–2.6 |
| H–C–O (alcohols, ethers) | 3.1–3.9 |
| H–C–Cl or H–C–Br | 3.1–4.2 |
| ~RCOO-CH~ | 3.7–4.1 |
| H–C=C | 4.5–6.0 |
| RCHO | 9.0–10.0 |
| RCOOH | 10.0–12.0 |

=== cards
What does the number of peaks in a ~^{13}C~ spectrum show? :: The number of different carbon environments
What does integration show? :: The ratio of hydrogens in each environment
What does splitting show? :: The number of hydrogens on adjacent carbons, plus one
What standard is used in NMR? :: TMS (tetramethylsilane), at δ = 0
Reasons why TMS is a good standard :: Single strong peak, away from others, inert, and low boiling point
Why use ~CDCl3~ as a solvent? :: It contains no ~^{1}H~, so it gives no peak in the proton spectrum
Ratio of peak heights in a quartet :: 1 : 3 : 3 : 1
What does a 3H triplet with a 2H quartet show? :: An ethyl group
δ range for an aldehyde proton :: 9.0–10.0 ppm
How many ~^{13}C~ peaks does propan-2-ol have? :: 2

=== questions
? How many peaks are in the ~^{13}C~ NMR spectrum of 2-methylpropan-2-ol?
* 2
- 1
- 3
- 4
! The three ~CH3~ groups are equivalent, and C–OH is the second environment.

? What splitting pattern does the ~CH2~ group give in ~CH3CH2COCH3~?
* Quartet
- Triplet
- Doublet
- Singlet
! There are 3 hydrogens on the adjacent carbon, so 3 + 1 = 4.

? Which compound has only one peak in its ~^{1}H~ NMR spectrum?
* Propanone
- Propanal
- Propan-1-ol
- Propanoic acid
! All six hydrogens are equivalent.

? Which is *not* a reason for using TMS as a standard?
* It reacts with the sample
- It gives a single peak
- It has a low boiling point
- Its peak is away from most others
! TMS is inert.

? A compound ~C4H8O2~ has three ~^{1}H~ peaks: a singlet (3H), a quartet (2H) and a triplet (3H). The singlet is at δ 3.7. What is it?
* Methyl propanoate
- Ethyl ethanoate
- Butanoic acid
- Propyl methanoate
! A ~CH3~ singlet at δ 3.7 is bonded to O, so it is ~CH3CH2COOCH3~. In ethyl ethanoate the singlet is near 2.0.

@? [3] Explain how proton NMR could distinguish propanal from propanone.
+ Propanone gives one peak (a singlet), because all its hydrogens are equivalent
+ Propanal gives three peaks
+ Propanal has a peak at δ 9.0–10.0 from the CHO proton
! Any two clear differences with reasons would be enough in practice.

? How many peaks are there in the ~^{13}C~ NMR spectrum of 1,4-dimethylbenzene?
* 3
- 2
- 4
- 8
! The two ~CH3~ carbons are the same, the two ring carbons joined to them are the same, and so are the other four ring carbons.

? What is the ratio of the areas of the peaks in the ~^{1}H~ NMR spectrum of ethyl ethanoate, in the order ~CH3CO~, ~OCH2~, ~CH3~?
* 3 : 2 : 3
- 1 : 1 : 1
- 3 : 1 : 3
- 6 : 2 : 1
! The area is proportional to the number of protons in each environment.

? A peak in a ~^{1}H~ NMR spectrum is a triplet. What does this show?
* There are two protons on the adjacent carbon
- There are three protons in that environment
- There are three protons on the adjacent carbon
- There are three identical molecules in the sample
! The *n* + 1 rule uses the number of neighbouring protons, *n*.

? A compound ~C5H10O~ has only two peaks in its ~^{1}H~ NMR spectrum: a triplet (6H) and a quartet (4H). What is it?
* Pentan-3-one
- Pentan-2-one
- Pentanal
- 3-methylbutanone
! ~CH3CH2COCH2CH3~ is symmetrical, so it has two identical ethyl groups.

? A compound ~C4H10O~ has two singlets in its ~^{1}H~ NMR spectrum, with areas in the ratio 9 : 1. What is it?
* 2-methylpropan-2-ol
- Butan-1-ol
- Butan-2-ol
- Ethoxyethane
! Nine equivalent protons mean three ~CH3~ groups on one carbon. The other singlet is the O–H.

? What is the splitting pattern of the ~CH3~ groups in 2-chloropropane, ~CH3CHClCH3~?
* Doublet
- Singlet
- Triplet
- Septet
! The next carbon has one proton, so there are 1 + 1 = 2 lines.

@? [4] A compound ~C4H8O2~ has these ~^{1}H~ NMR peaks: δ 1.2 (triplet, 3H), δ 2.0 (singlet, 3H) and δ 4.1 (quartet, 2H). Deduce its structure and explain your reasoning.
+ The triplet and quartet show a ~CH3CH2~ group
+ δ 4.1 shows that the ~CH2~ is next to an O of an ester
+ The singlet at δ 2.0 is a ~CH3~ next to C=O, with no neighbouring protons
+ So it is ethyl ethanoate, ~CH3COOCH2CH3~
! In methyl propanoate, the singlet would be near δ 3.7 and the quartet near δ 2.3.

@? [3] Give three reasons why tetramethylsilane (TMS) is used as a standard in NMR.
+ All its protons (and carbons) are equivalent, so it gives one strong peak
+ The peak is well away from most other peaks
+ It is inert (or non-toxic) and volatile, so it is easy to remove
! TMS is ~Si(CH3)4~ and its peak is set at δ = 0.

@? [2] Explain how ~^{13}C~ NMR could distinguish butan-1-ol from 2-methylpropan-1-ol.
+ Butan-1-ol has four peaks
+ 2-methylpropan-1-ol has three peaks, because its two ~CH3~ groups are equivalent
! State the number for both compounds.

@? [2] Explain why samples for proton NMR are dissolved in ~CDCl3~ or ~CCl4~, and not in ~CHCl3~.
+ ~CHCl3~ contains a proton, which would give its own peak
+ ~CDCl3~ and ~CCl4~ contain no ~^{1}H~ atoms, so they give no peak
! D is deuterium, ~^{2}H~.
