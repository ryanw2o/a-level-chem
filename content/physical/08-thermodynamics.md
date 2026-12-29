---
id: thermodynamics
title: Thermodynamics
short: Thermodynamics
ref: 3.1.8
level: Year 2
papers: 1, 3
needs: recap-gcse
blurb: Born–Haber cycles, enthalpy of solution, entropy and Gibbs free energy.
---
## The definitions
Born–Haber questions depend on exact definitions. Every one of them is for **one mole**, and state symbols matter.

| Enthalpy change | Definition | Example |
|---|---|---|
| Formation, Δ_f_*H* | One mole of a compound forms from its elements in their standard states | ~Na(s) + ½Cl2(g) -> NaCl(s)~ |
| Atomisation, Δ_at_*H* | One mole of **gaseous atoms** forms from the element in its standard state | ~½Cl2(g) -> Cl(g)~ |
| First ionisation energy | One mole of electrons is removed from one mole of gaseous atoms | ~Na(g) -> Na^+(g) + e^-~ |
| First electron affinity | One mole of gaseous atoms each gain an electron to form gaseous 1− ions | ~Cl(g) + e^- -> Cl^-(g)~ |
| Lattice formation | One mole of an ionic solid forms from its **gaseous ions** | ~Na^+(g) + Cl^-(g) -> NaCl(s)~ |
| Lattice dissociation | One mole of an ionic solid separates into its gaseous ions | ~NaCl(s) -> Na^+(g) + Cl^-(g)~ |
| Hydration | One mole of gaseous ions becomes aqueous ions | ~Na^+(g) -> Na^+(aq)~ |
| Solution | One mole of an ionic solid dissolves to infinite dilution, so that the ions don't interact | ~NaCl(s) -> Na^+(aq) + Cl^-(aq)~ |

::: tip Second electron affinity is endothermic
Adding an electron to an ion that is already negative means overcoming repulsion. So ~O^-(g) + e^- -> O^2-(g)~ takes in energy.
:::

## Born–Haber cycles
A Born–Haber cycle uses Hess's law to find a value you can't measure directly, usually the lattice enthalpy.

[[fig:born-haber]] Sodium chloride, values in kJ mol⁻¹. Up is endothermic and down is exothermic.

::: worked Lattice enthalpy of formation of NaCl
Going the long way round equals the direct route:

−411 = 107 + 496 + 122 − 349 + Δ_latt_*H*

Δ_latt_*H* = −411 − 376 = −787 kJ mol⁻¹
:::

::: mistake Compounds such as ~MgCl2~
You need the first **and** second ionisation energies of Mg, **two** atomisations of Cl and **two** electron affinities.
:::

## Theory against experiment
The **perfect ionic model** assumes ions are point charges (perfect spheres) with only electrostatic attraction. Comparing it with the Born–Haber value tells you about the bonding.
- Values that **agree** closely, as for NaCl, show that the bonding is almost purely ionic.
- A Born–Haber value that is **larger** in size, as for AgCl, shows **covalent character**. Small, highly charged positive ions polarise large negative ions.

## Enthalpy of solution
$$\Delta_{sol}H = \Delta_{latt.diss}H + \sum\Delta_{hyd}H$$

Hydration enthalpies are always negative, because ions attract the δ+ or δ− ends of water molecules. They are more negative for smaller ions with higher charges.

::: worked Dissolving NaCl
Lattice dissociation +787, hydration of ~Na^+~ −406 and of ~Cl^-~ −377.

Δ_sol_*H* = 787 − 406 − 377 = +4 kJ mol⁻¹
:::

## Entropy
**Entropy, *S*,** is a measure of disorder. It increases from solid to liquid to gas, when a solid dissolves, and when the number of moles of gas goes up. A perfect crystal at 0 K has zero entropy.

$$\Delta S = \sum S(\text{products}) - \sum S(\text{reactants})$$

Entropy has units of **J** K⁻¹ mol⁻¹. Elements do *not* have zero entropy.

## Gibbs free energy
Enthalpy alone can't tell you whether a reaction happens, because some endothermic reactions do. Free energy combines both.

$$\Delta G = \Delta H - T\Delta S$$

A reaction is **feasible when Δ*G* ≤ 0**.

::: mistake Joules and kilojoules
Δ*H* is in kJ but Δ*S* is in J. Divide Δ*S* by 1000 before you use it.
:::

| Δ*H* | Δ*S* | Feasible |
|---|---|---|
| − | + | At all temperatures |
| + | − | Never |
| − | − | Below a certain temperature |
| + | + | Above a certain temperature |

At the temperature where a reaction **just becomes feasible**, Δ*G* = 0, so *T* = Δ*H* ÷ Δ*S*. The same is true of a change of state, so you can find Δ*S* for boiling water.

::: worked When does ~CaCO3~ decompose?
Δ*H* = +178 kJ mol⁻¹ and Δ*S* = +161 J K⁻¹ mol⁻¹

T = 178 ÷ 0.161 = 1106 K
:::

### Graphs of Δ*G* against *T*
[[fig:entropy-g]] Compare Δ*G* = −Δ*S* × *T* + Δ*H* with y = mx + c.

??? A reaction is feasible but nothing seems to happen. Why?
The activation energy may be so high that the rate is very slow. Feasibility says nothing about rate.

=== cards
Define enthalpy of atomisation :: The enthalpy change when one mole of gaseous atoms forms from an element in its standard state
Define enthalpy of lattice formation :: The enthalpy change when one mole of an ionic solid forms from its gaseous ions
Define enthalpy of lattice dissociation :: The enthalpy change when one mole of an ionic solid separates into its gaseous ions
Define enthalpy of hydration :: The enthalpy change when one mole of gaseous ions becomes aqueous ions
Define first electron affinity :: The enthalpy change when one mole of gaseous atoms gain one mole of electrons to form one mole of gaseous 1− ions
Why is the second electron affinity of oxygen endothermic? :: The electron is repelled by the negative ~O^-~ ion
What does the perfect ionic model assume? :: Ions are perfect spheres (point charges) with only electrostatic attraction between them
What does a difference between theoretical and Born–Haber lattice enthalpies show? :: The bonding has covalent character
Equation for Gibbs free energy :: $\Delta G = \Delta H - T\Delta S$
When is a reaction feasible? :: When Δ*G* ≤ 0
Units of entropy :: J K⁻¹ mol⁻¹
How do you find the temperature at which a reaction becomes feasible? :: Set Δ*G* = 0, so T = Δ*H* ÷ Δ*S*
On a graph of Δ*G* against *T*, what is the gradient? :: −Δ*S*
Enthalpy of solution in terms of lattice and hydration enthalpies :: Lattice dissociation enthalpy + sum of the hydration enthalpies

=== questions
? Which equation represents the enthalpy of atomisation of bromine?
* ~½Br2(l) -> Br(g)~
- ~Br2(l) -> 2Br(g)~
- ~½Br2(g) -> Br(g)~
- ~Br2(g) -> 2Br(g)~
! One mole of gaseous atoms forms from bromine in its standard state, which is liquid.

#? [3] Calculate the lattice enthalpy of formation of KBr from these values in kJ mol⁻¹: Δ_f_*H*(KBr) = −394, Δ_at_*H*(K) = +90, first ionisation energy of K = +418, Δ_at_*H*(Br) = +112, electron affinity of Br = −325.
= -689 kJ mol⁻¹ ;; -394-90-418-112+325
! −394 = 90 + 418 + 112 − 325 + Δ_latt_*H*, so Δ_latt_*H* = −394 − 295 = −689 kJ mol⁻¹.

#? [2] Calculate the enthalpy of solution of ~CaCl2~. Lattice dissociation = +2237, hydration of ~Ca^2+~ = −1650, hydration of ~Cl^-~ = −364 kJ mol⁻¹.
= -141 kJ mol⁻¹ ;; 2237-1650-2*364
! 2237 − 1650 − (2 × 364) = −141 kJ mol⁻¹

#? [3] For a reaction, Δ*H* = +117 kJ mol⁻¹ and Δ*S* = +175 J K⁻¹ mol⁻¹. Calculate Δ*G* at 298 K in kJ mol⁻¹.
= 64.9 kJ mol⁻¹ ;; 117-298*0.175
! ΔG = 117 − (298 × 0.175) = 117 − 52.15 = +64.9 kJ mol⁻¹. It isn't feasible at 298 K.

#? [2] The enthalpy of vaporisation of water is +40.7 kJ mol⁻¹ and water boils at 373 K. Calculate the entropy change in J K⁻¹ mol⁻¹.
= 109 J K⁻¹ mol⁻¹ ;; 40700/373
! At the boiling point ΔG = 0, so ΔS = 40 700 ÷ 373 = 109 J K⁻¹ mol⁻¹.

? Which reaction has the largest increase in entropy?
* ~2NH4Cl(s) -> 2NH3(g) + 2HCl(g)~
- ~N2(g) + 3H2(g) -> 2NH3(g)~
- ~H2O(l) -> H2O(g)~
- ~NaCl(s) -> NaCl(aq)~
! It makes four moles of gas from a solid.

? A reaction has a negative Δ*H* and a negative Δ*S*. When is it feasible?
* Only below a certain temperature
- Only above a certain temperature
- At all temperatures
- At no temperature
! −TΔS is positive and grows with temperature, so ΔG becomes positive above a certain point.

@? [3] The theoretical lattice enthalpy of formation of silver iodide is −736 kJ mol⁻¹ and the Born–Haber value is −876 kJ mol⁻¹. Explain the difference.
+ The theoretical value assumes a perfect ionic model with only electrostatic attraction
+ Silver iodide has covalent character
+ So the actual attraction is stronger, because the iodide ion is large and easily polarised (distorted)
! For NaCl the two values are almost the same.

@? [2] Explain why the enthalpy of hydration of ~Mg^2+~ is more exothermic than that of ~Na^+~.
+ ~Mg^2+~ has a higher charge and a smaller radius (a higher charge density)
+ So it attracts the δ− oxygen of water molecules more strongly
! You must mention the attraction to water, not only the charge.

? What is the value of Δ*G* for a pure substance that is melting at its melting point?
* Zero
- Greater than zero
- Less than zero
- Equal to Δ*H*
! The solid and the liquid are in equilibrium. That is why Δ*S* = Δ*H* ÷ *T* for a change of state.

? Which compound has the most exothermic lattice enthalpy of formation?
* ~MgO~
- ~CaO~
- ~NaF~
- ~NaCl~
! Both ions have a charge of 2, and ~Mg^2+~ is smaller than ~Ca^2+~.

? Which equation represents the first electron affinity of oxygen?
* ~O(g) + e^- -> O^-(g)~
- ~½O2(g) + e^- -> O^-(g)~
- ~O^-(g) + e^- -> O^2-(g)~
- ~O(g) -> O^+(g) + e^-~
! Electron affinity starts from gaseous atoms, not molecules.

? Which ion has the most exothermic enthalpy of hydration?
* ~Al^3+~
- ~Mg^2+~
- ~Na^+~
- ~K^+~
! It is the smallest and has the highest charge, so it attracts water molecules most strongly.

#? [4] Calculate the lattice enthalpy of formation of ~MgCl2~ in kJ mol⁻¹. Δ_f_*H*(~MgCl2~) = −642, Δ_at_*H*(Mg) = +148, ionisation energies of Mg = +738 and +1451, Δ_at_*H*(Cl) = +122, electron affinity of Cl = −349.
= -2525 kJ mol⁻¹ ;; -642-148-738-1451-2*122+2*349
! −642 = 148 + 738 + 1451 + (2 × 122) + (2 × −349) + Δ_latt_*H*. The first five terms total +1883, so Δ_latt_*H* = −642 − 1883 = −2525.

#? [4] Calculate the second electron affinity of oxygen in kJ mol⁻¹. Δ_f_*H*(CaO) = −635, Δ_at_*H*(Ca) = +178, ionisation energies of Ca = +590 and +1145, Δ_at_*H*(O) = +249, first electron affinity of O = −141, lattice formation enthalpy of CaO = −3401.
= +745 kJ mol⁻¹ ;; -635-178-590-1145-249+141+3401
! −635 = 178 + 590 + 1145 + 249 − 141 + EA₂ − 3401. The known terms total −1380, so EA₂ = −635 + 1380 = +745.

#? [2] The enthalpy of solution of LiCl is −37 kJ mol⁻¹. The hydration enthalpies are ~Li^+~ = −519 and ~Cl^-~ = −364 kJ mol⁻¹. Calculate the lattice enthalpy of dissociation of LiCl.
= +846 kJ mol⁻¹ ;; -37+519+364
! −37 = Δ_diss_*H* − 519 − 364, so Δ_diss_*H* = +846.

#? [2] Calculate Δ*S* in J K⁻¹ mol⁻¹ for ~N2(g) + 3H2(g) -> 2NH3(g)~. *S* values: ~N2~ = 192, ~H2~ = 131, ~NH3~ = 193 J K⁻¹ mol⁻¹.
= -199 J K⁻¹ mol⁻¹ ;; 2*193-192-3*131
! (2 × 193) − (192 + 3 × 131) = 386 − 585 = −199. Four moles of gas become two.

#? [2] For ~CaCO3(s) -> CaO(s) + CO2(g)~, Δ*H* = +178 kJ mol⁻¹ and Δ*S* = +165 J K⁻¹ mol⁻¹. Calculate the lowest temperature, in K, at which it is feasible.
= 1079 K ;; 178000/165
! At Δ*G* = 0, *T* = Δ*H* ÷ Δ*S* = 178 000 ÷ 165 = 1079 K.

#? [2] A graph of Δ*G* against *T* is a straight line. Δ*G* is +53.0 kJ mol⁻¹ at 300 K and +21.0 kJ mol⁻¹ at 500 K. Calculate Δ*S* in J K⁻¹ mol⁻¹.
= +160 J K⁻¹ mol⁻¹ ;; (53-21)/200*1000
! The gradient is −Δ*S*. Gradient = −32.0 ÷ 200 = −0.160 kJ K⁻¹ mol⁻¹, so Δ*S* = +160 J K⁻¹ mol⁻¹.

@? [3] The reaction of citric acid with sodium hydrogencarbonate solution is endothermic, but it happens at room temperature. Explain why.
+ A gas (~CO2~) is formed, so the entropy increases
+ *T*Δ*S* is larger than Δ*H*
+ So Δ*G* is negative and the reaction is feasible
! Use Δ*G* = Δ*H* − *T*Δ*S* in the answer.

@? [2] The entropy of water increases a little when ice melts and much more when water boils. Explain the difference.
+ Molecules in a liquid are only a little more disordered than in a solid
+ Molecules in a gas are far apart and move randomly, so there is much more disorder
! The question asks you to compare, so talk about both changes.

@? [2] Δ*G* for changing diamond into graphite is negative at 298 K, but diamonds don't change. Explain why.
+ The activation energy is very high
+ So the rate is far too slow to notice
! Δ*G* tells you whether a reaction is feasible. It says nothing about how fast it is.

@? [2] State two assumptions of the perfect ionic model.
+ The ions are perfect spheres (point charges)
+ There is only electrostatic attraction between them, with no covalent character
! "The charge is spread evenly" is another way to put the first point.
