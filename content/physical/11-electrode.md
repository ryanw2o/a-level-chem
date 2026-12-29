---
id: electrode-potentials
title: Electrode potentials and cells
short: Electrode potentials
ref: 3.1.11
level: Year 2
papers: 1, 3
needs: cells-fuel-cells, materials
blurb: Standard electrode potentials, cell notation, predicting reactions, and commercial cells.
---
## Half-cells
When a metal is placed in a solution of its ions, an equilibrium is set up. By convention it is always written as a **reduction**.

~~ Zn^2+(aq) + 2e^- <=> Zn(s)
~~ Cu^2+(aq) + 2e^- <=> Cu(s)

Join two half-cells and one pushes electrons through the wire towards the other.

[[fig:cell]] A cell made from two half-cells.

- The **salt bridge** completes the circuit by letting ions move. It is often filter paper soaked in potassium nitrate solution, which doesn't react with the electrodes or the solutions.
- The **high-resistance voltmeter** stops current flowing, so it reads the maximum potential difference, the **EMF**.
- When both species are ions, such as ~Fe^3+~ and ~Fe^2+~, use an inert **platinum** electrode.

## The standard hydrogen electrode
You can only measure differences in potential. So every half-cell is compared with the **standard hydrogen electrode (SHE)**, which is defined as 0.00 V.

~~ 2H^+(aq) + 2e^- <=> H2(g)

Standard conditions are **298 K**, **100 kPa** gas pressure and **1.00 mol dm⁻³** ion concentration. The hydrogen electrode uses platinum coated in platinum black.

::: tip 1.00 mol dm⁻³ of which ion?
The concentration of ~H^+~ must be 1.00 mol dm⁻³. That means 1.00 mol dm⁻³ HCl, but only 0.500 mol dm⁻³ ~H2SO4~ if you treat it as fully ionised.
:::

## Using *E*⦵ values
| Half-equation | *E*⦵ / V |
|---|---|
| ~MnO4^- + 8H^+ + 5e^- <=> Mn^2+ + 4H2O~ | +1.51 |
| ~Cl2 + 2e^- <=> 2Cl^-~ | +1.36 |
| ~Fe^3+ + e^- <=> Fe^2+~ | +0.77 |
| ~Cu^2+ + 2e^- <=> Cu~ | +0.34 |
| ~2H^+ + 2e^- <=> H2~ | 0.00 |
| ~Fe^2+ + 2e^- <=> Fe~ | −0.44 |
| ~Zn^2+ + 2e^- <=> Zn~ | −0.76 |

- The more **positive** the value, the better the species on the **left** is as an oxidising agent.
- The more **negative** the value, the better the species on the **right** is as a reducing agent.

$$E_{cell} = E^\ominus_{positive} - E^\ominus_{negative}$$

A reaction is feasible if the EMF is **positive**. The half-cell with the more positive value is reduced. The other one is reversed.

::: worked Will iron(III) oxidise copper?
~Fe^3+~/~Fe^2+~ is +0.77 V and ~Cu^2+~/Cu is +0.34 V.

EMF = 0.77 − 0.34 = +0.43 V, so yes.

~~ 2Fe^3+ + Cu -> 2Fe^2+ + Cu^2+
:::

::: mistake Doubling *E*⦵
When you multiply a half-equation to balance electrons, **don't** multiply its electrode potential.
:::

## Cell notation
Write the **more negative** half-cell on the left. Put the most oxidised species next to the salt bridge, shown by ∥.

Zn(s) ∣ ~Zn^2+(aq)~ ∥ ~Cu^2+(aq)~ ∣ Cu(s)

A single line ∣ marks a change of phase, and a comma separates species in the same phase. For the hydrogen electrode and an iron ion half-cell:

Pt(s) ∣ ~H2(g)~ ∣ ~H^+(aq)~ ∥ ~Fe^3+(aq)~, ~Fe^2+(aq)~ ∣ Pt(s)

::: practical 8: Measuring the EMF of a cell
Clean the metals with emery paper to remove oxide. Use 1.00 mol dm⁻³ solutions, connect them with a salt bridge soaked in ~KNO3~, and use a high-resistance voltmeter. Change one electrode at a time and compare your EMF with the data-book value.
:::

## Commercial cells
**Lithium-ion cells** are rechargeable and power phones and laptops.

~~ Positive: Li^+ + CoO2 + e^- -> Li^+[CoO2]^-
~~ Negative: Li -> Li^+ + e^-

**Alkaline hydrogen–oxygen fuel cell**, which has an EMF of +1.23 V:

~~ Negative: H2 + 2OH^- -> 2H2O + 2e^-
~~ Positive: O2 + 2H2O + 4e^- -> 4OH^-
~~ Overall: 2H2 + O2 -> 2H2O

The EMF is the same as in an acidic fuel cell, because the overall reaction is the same. A fuel cell doesn't need recharging. Hydrogen is flammable though, and making it can release ~CO2~.

??? Why does the EMF of a cell fall to zero as it is used?
The reactants are used up and the cell reaction approaches equilibrium.

=== cards
Standard conditions for electrode potentials :: 298 K, 100 kPa and 1.00 mol dm⁻³ ions
What is the standard hydrogen electrode's potential? :: 0.00 V, by definition
What does the salt bridge do? :: It lets ions move between the solutions to complete the circuit
Why use a high-resistance voltmeter? :: So that no current flows and the EMF can be measured
When do you need a platinum electrode? :: When the half-cell has no solid metal, such as ~Fe^3+~/~Fe^2+~
How do you calculate EMF? :: More positive *E* − more negative *E*, or right − left in the cell notation
Which half-cell goes on the left in cell notation? :: The more negative one
Which species in a table of *E* values is the strongest oxidising agent? :: The one on the left of the half-equation with the most positive value
Negative electrode reaction in an alkaline fuel cell :: ~H2 + 2OH^- -> 2H2O + 2e^-~
Positive electrode reaction in an alkaline fuel cell :: ~O2 + 2H2O + 4e^- -> 4OH^-~
Positive electrode reaction in a lithium cell when discharging :: ~Li^+ + CoO2 + e^- -> Li^+[CoO2]^-~
Negative electrode reaction in a lithium cell when discharging :: ~Li -> Li^+ + e^-~

=== questions
#? [1] Calculate the EMF of a cell made from ~Zn^2+~/Zn (−0.76 V) and ~Fe^2+~/Fe (−0.44 V).
= 0.32 V ;; -0.44+0.76
! −0.44 − (−0.76) = +0.32 V

? Which species in the table on this page is the strongest reducing agent?
* Zn
- ~Zn^2+~
- ~MnO4^-~
- ~Mn^2+~
! Zinc is on the right of the half-equation with the most negative value.

? Why is platinum used in a ~Fe^3+~/~Fe^2+~ half-cell?
* It is inert and conducts electricity
- It reacts slowly with ~Fe^3+~
- It speeds up the reduction of ~Fe^2+~
- It has an electrode potential of zero
! Both ions are in solution, so a solid conductor is needed that doesn't react.

? *E*⦵ for ~Cl2~/~Cl^-~ is +1.36 V, for ~Br2~/~Br^-~ it is +1.07 V and for ~Fe^3+~/~Fe^2+~ it is +0.77 V. Which reaction is feasible?
* ~Cl2 + 2Fe^2+ -> 2Cl^- + 2Fe^3+~
- ~Br2 + 2Cl^- -> 2Br^- + Cl2~
- ~2Fe^3+ + 2Br^- -> 2Fe^2+ + Br2~
- ~2Fe^3+ + 2Cl^- -> 2Fe^2+ + Cl2~
! EMF = 1.36 − 0.77 = +0.59 V. The other three have negative EMFs.

? Which change makes the electrode potential of ~Cu^2+ + 2e^- <=> Cu~ less positive?
* Lowering the concentration of ~Cu^2+~
- Using a larger piece of copper
- Raising the concentration of ~Cu^2+~
- Using a different voltmeter
! By Le Chatelier's principle, the equilibrium shifts left to replace ~Cu^2+~ and releases electrons, so the electrode is more negative.

@? [3] Use electrode potentials to explain why hydrochloric acid must not be used to acidify potassium manganate(VII). *E*⦵: ~MnO4^-~/~Mn^2+~ = +1.51 V, ~Cl2~/~Cl^-~ = +1.36 V.
+ *E*⦵ for ~MnO4^-~/~Mn^2+~ is more positive than for ~Cl2~/~Cl^-~, or EMF = +0.15 V
+ So ~MnO4^-~ oxidises ~Cl^-~ ions to chlorine
+ Toxic chlorine forms, or the titre is too large
! Use dilute sulfuric acid instead.

@? [2] Give one advantage and one disadvantage of a hydrogen fuel cell compared with a lithium-ion cell in a car.
+ Advantage: it doesn't need electrical recharging, or it can be refuelled quickly
+ Disadvantage: hydrogen is flammable or hard to store, or making it may release ~CO2~
! Make each point a comparison.
