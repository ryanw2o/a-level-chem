import { blocks } from './markup.mjs';
export const tools = [
  { file: 'formulae.html', js: ['formulae-core.js', 'formulae.js'], sec: 'organic', title: 'Structural, displayed and skeletal formulae', desc: 'See 58 molecules drawn all three ways, match them up, then draw skeletal formulae yourself.', lead: 'Learn to read each kind of formula, then test yourself.', html: '<div id="fm"></div>' },
  { file: 'calculations.html', js: 'calculations.js', title: 'Calculation practice', desc: 'Endless new questions on moles, gases, titrations, pH, energetics and more, each with full working.', lead: 'Pick a type of calculation. You get new numbers every time, and the full working when you check your answer.', html: '<div id="calc"></div>' },
  { file: 'mechanisms.html', js: 'mechanisms.js', sec: 'organic', title: 'Reaction mechanisms', desc: 'All 17 mechanisms you need to draw, one step at a time.', lead: 'Try to draw each step on paper before you show it. Curly arrows are in colour.', html: '<div id="mech"></div>' },
  { file: 'shapes.html', js: 'shapes.js', sec: 'physical', title: '3D shapes of molecules', desc: 'Turn molecules around and see how lone pairs change the bond angles.', lead: 'Drag to turn a molecule. Hide the name to test yourself.', html: '<div id="shapes"></div>' },
  { file: 'ion-lab.html', js: 'ion-lab.js', sec: 'inorganic', title: 'Virtual ion lab', desc: 'Mix solutions and reagents, and learn every colour and precipitate.', lead: 'Choose a solution and a reagent to see what happens, or identify an unknown.', html: '<div id="lab"></div>' },
  { file: 'ph-curves.html', js: 'ph-curves.js', sec: 'physical', title: 'pH curves and indicators', desc: 'Run a titration with strong or weak acids and bases, and find an indicator that works.', html: '<div id="ph"></div>' },
  { file: 'maxwell-boltzmann.html', js: 'maxwell.js', sec: 'physical', title: 'Maxwell–Boltzmann distribution', desc: 'Change the temperature or add a catalyst, and watch how many molecules can react.', html: '<div id="mb"></div>' },
  { file: 'synthesis.html', js: 'synthesis.js', sec: 'organic', title: 'Synthesis route finder', desc: 'Pick a starting compound and a target, plan a route, then check it.', html: '<div id="syn"></div>' },
  { file: 'periodic-table.html', js: 'periodic-table.js', sec: 'inorganic', title: 'Periodic Table', desc: 'Masses, electron configurations and trends for every element.', html: '<div id="pt"></div>' },
];
export const dataPage = figure => blocks(`
## Constants
You're given the values you need in each paper.

| Quantity | Value |
|---|---|
| Gas constant, *R* | 8.31 J K⁻¹ mol⁻¹ |
| Avogadro constant, *L* | 6.022 × 10²³ mol⁻¹ |
| Planck constant, *h* | 6.63 × 10⁻³⁴ J s |
| Speed of light, *c* | 3.00 × 10⁸ m s⁻¹ |
| Ionic product of water, Kw, at 25 °C | 1.00 × 10⁻¹⁴ mol² dm⁻⁶ |
| Specific heat capacity of water | 4.18 J g⁻¹ K⁻¹ |

## Formulae to remember

| Use | Formula |
|---|---|
| Moles from mass | $n = \\dfrac{m}{M_r}$ |
| Moles in solution | $n = cV$, with *V* in dm³ |
| Ideal gas | $pV = nRT$ |
| Time of flight | $KE = \\tfrac{1}{2}mv^2$ and $v = \\dfrac{d}{t}$ |
| Heat energy | $q = mc\\Delta T$ |
| Free energy | $\\Delta G = \\Delta H - T\\Delta S$ |
| Cell EMF | $E_{cell} = E_{right} - E_{left}$ |
| pH | $pH = -\\log_{10}[H^+]$ |
| Weak acid | $K_a = \\dfrac{[H^+][A^-]}{[HA]}$ |
| Water | $K_w = [H^+][OH^-]$ |
| Percentage yield | actual ÷ theoretical × 100 |
| Atom economy | Mr of desired product ÷ sum of Mr of reactants × 100 |
| Rf value | distance moved by spot ÷ distance moved by solvent |

The Arrhenius equation, $k = Ae^{-E_a/RT}$, and $\\Delta E = h\\nu$ are used in questions too. Check your data sheet and the question to see what's given.

## Unit conversions

| From | To | Do this |
|---|---|---|
| cm³ | dm³ | ÷ 1000 |
| cm³ | m³ | ÷ 1 000 000 |
| dm³ | m³ | ÷ 1000 |
| kPa | Pa | × 1000 |
| °C | K | + 273 |
| J | kJ | ÷ 1000 |
| nm | m | × 10⁻⁹ |
| tonnes | g | × 1 000 000 |

## Infrared absorptions
These are in the Data Booklet.

| Bond | Wavenumber / cm⁻¹ |
|---|---|
| N–H (amines) | 3300–3500 |
| O–H (alcohols) | 3230–3550 |
| C–H | 2850–3300 |
| O–H (acids) | 2500–3000 |
| C≡N | 2220–2260 |
| C=O | 1680–1750 |
| C=C | 1620–1680 |
| C–O | 1000–1300 |
| C–C | 750–1100 |

## Proton NMR shifts
These are in the Data Booklet.

| Type of proton | δ / ppm |
|---|---|
| ROH | 0.5–5.0 |
| ~RCH3~ | 0.7–1.2 |
| ~RNH2~ | 1.0–4.5 |
| ~R2CH2~ | 1.2–1.4 |
| ~R3CH~ | 1.4–1.6 |
| H–C–C=O | 2.1–2.6 |
| H–C–O (alcohols, ethers) | 3.1–3.9 |
| H–C–Cl or H–C–Br | 3.1–4.2 |
| H–C–O–C=O (esters) | 3.7–4.1 |
| H–C=C | 4.5–6.0 |
| RCHO | 9.0–10.0 |
| RCOOH | 10.0–12.0 |

## Carbon-13 NMR shifts
These are in the Data Booklet.

| Type of carbon | δ / ppm |
|---|---|
| C–C | 5–40 |
| C–Cl or C–Br | 10–70 |
| C–C=O | 20–50 |
| C–N | 25–60 |
| C–O (alcohols, ethers, esters) | 50–90 |
| C=C | 90–150 |
| C≡N | 110–125 |
| Benzene ring | 110–160 |
| C=O (esters, acids, amides) | 160–185 |
| C=O (aldehydes, ketones) | 190–220 |

## Colours to remember

| Species | Colour |
|---|---|
| ~Cr2O7^2-~ to ~Cr^3+~ | Orange to green |
| ~MnO4^-~ to ~Mn^2+~ | Purple to colourless |
| ~VO2^+~, ~VO^2+~, ~V^3+~, ~V^2+~ | Yellow, blue, green, violet |
| ~[CuCl4]^2-~ | Yellow-green |
| ~[Co(H2O)6]^2+~ and ~[CoCl4]^2-~ | Pink and blue |
| ~[Cu(NH3)4(H2O)2]^2+~ | Deep blue |
| ~Br2~ in water | Orange |
| ~I2~ in water, as a solid and as a vapour | Brown, grey-black and purple |
`, { toc: null, figure });
