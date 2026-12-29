---
id: acids-bases
title: Acids and bases
short: Acids and bases
ref: 3.1.12
level: Year 2
papers: 1, 3
needs: solutions-gases
blurb: Brønsted–Lowry theory, pH, Kw, Ka, pH curves, indicators and buffers.
---
## Brønsted–Lowry acids and bases
A **Brønsted–Lowry acid** is a proton donor. A **Brønsted–Lowry base** is a proton acceptor. An acid–base reaction is the transfer of a proton.

~~ CH3COOH + H2O <=> CH3COO^- + H3O^+

::: tip When two acids meet
In ~HNO3 + H2SO4 <=> H2NO3^+ + HSO4^-~, sulfuric acid is stronger and donates a proton. Nitric acid acts as the *base*.
:::

## pH of a strong acid
$$pH = -\log_{10}[H^+] \qquad [H^+] = 10^{-pH}$$

A strong acid is fully ionised, so for a monoprotic acid [~H^+~] equals the acid's concentration. Give pH to **two decimal places**.

::: worked
The pH of 0.0250 mol dm⁻³ HCl is −log(0.0250) = 1.60.

For 0.0250 mol dm⁻³ ~H2SO4~, [~H^+~] = 0.0500, so pH = 1.30.
:::

## The ionic product of water, Kw
Water ionises slightly: ~H2O <=> H^+ + OH^-~

$$K_w = [H^+][OH^-] = 1.00 \times 10^{-14} \text{ mol}^2\text{ dm}^{-6} \text{ at 25 °C}$$

This gives the pH of a strong **base**. Find [~OH^-~], then [~H^+~] = Kw ÷ [~OH^-~], then pH.

::: worked
For 0.150 mol dm⁻³ NaOH: [~H^+~] = 1.00 × 10⁻¹⁴ ÷ 0.150 = 6.67 × 10⁻¹⁴, so pH = 13.18.
:::

The ionisation of water is **endothermic**, so Kw rises with temperature and the pH of pure water falls below 7. The water is **still neutral**, because [~H^+~] = [~OH^-~].

## Weak acids and Ka
Weak acids are only slightly ionised: ~HA <=> H^+ + A^-~

$$K_a = \frac{[H^+][A^-]}{[HA]} \qquad pK_a = -\log_{10}K_a$$

For a weak acid on its own, [~H^+~] = [~A^-~], and so little ionises that [HA] is almost its starting concentration:

$$[H^+] = \sqrt{K_a \times [HA]}$$

A **smaller pKa** means a stronger acid.

::: worked
Ka of ethanoic acid is 1.74 × 10⁻⁵ mol dm⁻³. For a 0.100 mol dm⁻³ solution:

[~H^+~] = √(1.74 × 10⁻⁵ × 0.100) = 1.32 × 10⁻³, so pH = 2.88
:::

## Mixtures of acid and base
Find moles of ~H^+~ and moles of ~OH^-~, then subtract. Divide what's left over by the **total volume** in dm³.
- **Excess strong acid:** pH = −log[~H^+~]
- **Excess strong base:** use Kw
- **Weak acid partly neutralised by strong base:** it's a buffer, so use Ka

## pH curves and indicators
[[fig:ph-curves]] Adding 0.1 mol dm⁻³ base to 25 cm³ of 0.1 mol dm⁻³ acid.

The **equivalence point** is where the amounts exactly react. It's in the middle of the steep section. Choose an indicator that **changes colour within the steep section**.

| Titration | Suitable indicator |
|---|---|
| Strong acid, strong base | Methyl orange or phenolphthalein |
| Strong acid, weak base | Methyl orange (3.1–4.4) |
| Weak acid, strong base | Phenolphthalein (8.3–10.0) |
| Weak acid, weak base | None. There is no steep section, so use a pH meter |

::: key Half-neutralisation
When half of a weak acid has been neutralised, [HA] = [~A^-~], so **pH = pKa**. Read it off the curve at half the equivalence volume.
:::

Draw your own curves with the [pH curve tool](../ph-curves.html).

::: practical 9: How pH changes during a titration
Calibrate the pH meter using buffer solutions of known pH, such as 4, 7 and 9. Add the base in small measured portions, stir, and record the pH each time. Use smaller portions near the equivalence point, where the pH changes fastest.
:::

## Buffers
A **buffer solution** resists changes in pH when **small amounts** of acid or alkali are added, or when it's diluted.

- An **acidic buffer** is a weak acid and its salt, such as ethanoic acid and sodium ethanoate.
- A **basic buffer** is a weak base and its salt, such as ammonia and ammonium chloride.

~~ CH3COOH <=> CH3COO^- + H^+

**Adding acid:** the extra ~H^+~ reacts with ~CH3COO^-~, and the equilibrium shifts left.

**Adding alkali:** ~OH^-~ reacts with ~H^+~, and more ~CH3COOH~ ionises to replace it.

[~H^+~] stays almost constant because there are large reserves of both ~CH3COOH~ and ~CH3COO^-~.

::: worked pH of a buffer
A solution contains 0.0300 mol of ethanoic acid and 0.0200 mol of sodium ethanoate. Ka = 1.74 × 10⁻⁵.

[~H^+~] = Ka × [HA] ÷ [~A^-~] = 1.74 × 10⁻⁵ × 0.0300 ÷ 0.0200 = 2.61 × 10⁻⁵

pH = 4.58

(The volume is the same for both, so it cancels.)
:::

Buffers keep blood at about pH 7.4, and are used in shampoos, washing powders and food.

=== cards
Define a Brønsted–Lowry acid :: A proton donor
Define a Brønsted–Lowry base :: A proton acceptor
Definition of pH :: $-\log_{10}[H^+]$
Expression for Kw :: $K_w = [H^+][OH^-]$
Value of Kw at 25 °C :: 1.00 × 10⁻¹⁴ mol² dm⁻⁶
Expression for the Ka of HA :: $K_a = \dfrac{[H^+][A^-]}{[HA]}$
How do you find [~H^+~] in a weak acid? :: $\sqrt{K_a \times [HA]}$
What is true at half-neutralisation? :: pH = pKa
Why is hot pure water neutral even when its pH is below 7? :: [~H^+~] = [~OH^-~]
Define a buffer :: A solution that resists changes in pH when small amounts of acid or alkali are added
What makes an acidic buffer? :: A weak acid and its salt
Indicator for a weak acid and strong base titration :: Phenolphthalein
Indicator for a strong acid and weak base titration :: Methyl orange
Why is there no indicator for a weak acid and weak base? :: The curve has no steep section
How do you calibrate a pH meter? :: Measure buffer solutions of known pH and adjust the readings or plot a calibration graph

=== questions
#? [1] Calculate the pH of 0.0450 mol dm⁻³ ~HNO3~.
= 1.35 ;; -log(0.045)
! −log(0.0450) = 1.35

#? [3] Calculate the pH of 0.0200 mol dm⁻³ ~Ba(OH)2~ at 25 °C.
= 12.60 ;; -log(1e-14/0.04)
! [~OH^-~] = 2 × 0.0200 = 0.0400. [~H^+~] = 1.00 × 10⁻¹⁴ ÷ 0.0400 = 2.50 × 10⁻¹³. pH = 12.60.

#? [3] Calculate the pH of 0.250 mol dm⁻³ methanoic acid. (Ka = 1.78 × 10⁻⁴ mol dm⁻³)
= 2.18 ;; -log(sqrt(1.78e-4*0.25))
! [~H^+~] = √(1.78 × 10⁻⁴ × 0.250) = 6.67 × 10⁻³, so pH = 2.18.

#? [5] 25.0 cm³ of 0.100 mol dm⁻³ HCl is mixed with 15.0 cm³ of 0.100 mol dm⁻³ NaOH. Calculate the pH of the mixture.
= 1.60 ;; -log((2.5e-3-1.5e-3)/0.04)
! ~H^+~ left = 2.50 × 10⁻³ − 1.50 × 10⁻³ = 1.00 × 10⁻³ mol in 40.0 cm³. [~H^+~] = 0.0250, so pH = 1.60.

#? [5] 40.0 cm³ of 0.200 mol dm⁻³ ethanoic acid is mixed with 20.0 cm³ of 0.150 mol dm⁻³ NaOH. Calculate the pH. (Ka = 1.74 × 10⁻⁵)
= 4.54 ;; -log(1.74e-5*(8e-3-3e-3)/3e-3)
! Acid: 8.00 × 10⁻³ − 3.00 × 10⁻³ = 5.00 × 10⁻³ mol left. Salt: 3.00 × 10⁻³ mol. [~H^+~] = 1.74 × 10⁻⁵ × 5.00 ÷ 3.00 = 2.90 × 10⁻⁵, so pH = 4.54.

? Which species acts as a base in ~NH4^+ + H2O <=> NH3 + H3O^+~, reading left to right?
* ~H2O~
- ~NH4^+~
- ~H3O^+~
- ~NH3~
! Water accepts a proton in the forward reaction. ~NH3~ is the base in the reverse reaction.

? Which indicator suits a titration of ethanoic acid with sodium hydroxide?
* Phenolphthalein (8.3–10.0)
- Methyl orange (3.1–4.4)
- Bromocresol green (3.8–5.4)
- Methyl red (4.4–6.2)
! The steep section of the curve runs from about pH 7 to 11.

@? [3] Explain how a buffer of ethanoic acid and sodium ethanoate resists a change in pH when a small amount of hydrochloric acid is added.
+ The added ~H^+~ ions react with ~CH3COO^-~ ions, ~H^+ + CH3COO^- -> CH3COOH~
+ The equilibrium shifts to the left to remove the added ~H^+~
+ There is a large reserve of ~CH3COO^-~, so [~H^+~] and the pH stay almost constant
! An equation makes this answer much clearer.

@? [2] The pH of pure water at 50 °C is 6.63. Explain why it is still neutral.
+ The concentrations of ~H^+~ and ~OH^-~ are equal
+ Kw is larger at 50 °C because the ionisation of water is endothermic
! "Neutral means pH 7" is true only at 25 °C.
