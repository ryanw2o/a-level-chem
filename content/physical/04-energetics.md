---
id: energetics
title: Energetics
short: Energetics
ref: 3.1.4
level: Year 1
papers: 1, 2, 3
needs: recap-gcse
blurb: Enthalpy changes, calorimetry, Hess's law and bond enthalpies.
---
## Enthalpy change
**Enthalpy change, Δ*H***, is the heat energy change measured under conditions of **constant pressure**. Exothermic reactions give out heat and have a negative Δ*H*. Endothermic reactions take in heat and have a positive Δ*H*.

Standard conditions are **100 kPa** and a stated temperature, usually **298 K**. The symbol ⦵ shows that a value is standard.

[[fig:energy-profiles]] The dashed lines show the route with a catalyst. Δ*H* doesn't change.

::: key Learn these definitions word for word
**Standard enthalpy of formation, Δ_f_*H*⦵:** the enthalpy change when **one mole of a compound** forms from its **elements**, with all substances in their standard states under standard conditions.

**Standard enthalpy of combustion, Δ_c_*H*⦵:** the enthalpy change when **one mole of a substance** burns **completely in oxygen**, with all substances in their standard states under standard conditions.
:::

The enthalpy of formation of an **element** in its standard state is zero.

## Calorimetry
$$q = mc\Delta T$$

*q* is heat in J, *m* is the mass in g of the **substance that changes temperature** (usually water or solution), *c* is the specific heat capacity (4.18 J g⁻¹ K⁻¹ for water) and Δ*T* is the temperature change.

Then divide by the moles that reacted. Change J to kJ, and add the sign yourself.

$$\Delta H = -\frac{q}{n} \text{ (when the temperature rises)}$$

::: worked Enthalpy of neutralisation
50.0 cm³ of 1.00 mol dm⁻³ HCl is mixed with 50.0 cm³ of 1.00 mol dm⁻³ NaOH. The temperature rises by 6.7 °C.

1. m = 100 g, so q = 100 × 4.18 × 6.7 = 2801 J = 2.80 kJ
2. n = 1.00 × 0.0500 = 0.0500 mol
3. ΔH = −2.80 ÷ 0.0500 = −56.0 kJ mol⁻¹
:::

::: practical 2: Measuring an enthalpy change
Use a polystyrene cup in a beaker with a lid. Record the temperature every minute for a few minutes, add the reactant at a known time, then keep recording. **Plot temperature against time and extrapolate the cooling line back** to the time of mixing. This gives the temperature change that would have happened with no heat loss.
:::

Experimental combustion values are usually **less exothermic** than data-book values. This is because of heat loss to the surroundings, incomplete combustion, evaporation of the fuel and heat absorbed by the calorimeter.

## Hess's law
**The enthalpy change of a reaction is independent of the route taken.** This lets you find values you can't measure directly.

[[fig:hess]] Using enthalpies of formation: Δ*H* = Σ Δ_f_*H*(products) − Σ Δ_f_*H*(reactants).

[[fig:hess-comb]] Using enthalpies of combustion: Δ*H* = Σ Δ_c_*H*(reactants) − Σ Δ_c_*H*(products).

::: worked Using formation data
Find Δ*H* for ~2SO2(g) + O2(g) -> 2SO3(g)~. Values of Δ_f_*H*⦵: ~SO2~ = −297, ~SO3~ = −396 kJ mol⁻¹.

ΔH = (2 × −396) − (2 × −297 + 0) = −792 + 594 = −198 kJ mol⁻¹
:::

::: mistake Which way round?
Formation is products minus reactants. Combustion is reactants minus products. If you aren't sure, draw the cycle and follow the arrows.
:::

## Bond enthalpies
**Mean bond enthalpy** is the enthalpy change when one mole of a covalent bond is broken in the gas phase, **averaged over a range of compounds**.

$$\Delta H = \sum(\text{bonds broken}) - \sum(\text{bonds formed})$$

Breaking bonds is endothermic and making bonds is exothermic. Values from bond enthalpies differ from Hess's law values because they're **averages** and not specific to the molecules in the reaction. They also apply only to substances in the **gas** state.

::: worked Burning methane
~CH4 + 2O2 -> CO2 + 2H2O~, all gases. C–H 413, O=O 498, C=O 805, O–H 464 kJ mol⁻¹.

Broken: 4 × 413 + 2 × 498 = 2648

Formed: 2 × 805 + 4 × 464 = 3466

ΔH = 2648 − 3466 = −818 kJ mol⁻¹
:::

=== cards
Define enthalpy change :: The heat energy change measured under conditions of constant pressure
Define standard enthalpy of formation :: The enthalpy change when one mole of a compound forms from its elements, with all substances in their standard states under standard conditions
Define standard enthalpy of combustion :: The enthalpy change when one mole of a substance burns completely in oxygen, with all substances in their standard states under standard conditions
State Hess's law :: The enthalpy change of a reaction is independent of the route taken
Define mean bond enthalpy :: The enthalpy change to break one mole of a covalent bond in the gas phase, averaged over a range of compounds
Standard conditions :: 100 kPa and a stated temperature, usually 298 K
Δ*H* from enthalpies of formation :: Σ products − Σ reactants
Δ*H* from enthalpies of combustion :: Σ reactants − Σ products
Δ*H* from bond enthalpies :: Σ bonds broken − Σ bonds formed
What is *m* in $q = mc\Delta T$? :: The mass of the water or solution that changes temperature
Why does the enthalpy of formation of ~O2~ equal zero? :: It is an element in its standard state
Why do bond enthalpy values differ from Hess's law values? :: They are averages from different compounds, not specific to this one

=== questions
? Which equation represents the standard enthalpy of formation of ethanol?
* ~2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)~
- ~4C(s) + 6H2(g) + O2(g) -> 2C2H5OH(l)~
- ~C2H4(g) + H2O(g) -> C2H5OH(l)~
- ~2C(g) + 6H(g) + O(g) -> C2H5OH(g)~
! One mole of compound must form from elements in their standard states.

#? [3] Burning 0.600 g of propan-1-ol (Mr = 60.0) raises the temperature of 200 g of water by 18.5 °C. Calculate the experimental enthalpy of combustion in kJ mol⁻¹. (*c* = 4.18 J g⁻¹ K⁻¹)
= -1547 kJ mol⁻¹ ;; -(200*4.18*18.5/1000)/(0.6/60)
! q = 200 × 4.18 × 18.5 = 15 466 J = 15.47 kJ. n = 0.0100 mol. ΔH = −1547 kJ mol⁻¹.

#? [3] Calculate Δ*H* for ~C2H4(g) + H2(g) -> C2H6(g)~ using enthalpies of combustion: ~C2H4~ = −1411, ~H2~ = −286, ~C2H6~ = −1560 kJ mol⁻¹.
= -137 kJ mol⁻¹ ;; -1411-286+1560
! Reactants minus products: (−1411 − 286) − (−1560) = −137 kJ mol⁻¹.

#? [3] Calculate Δ*H* for ~N2(g) + 3H2(g) -> 2NH3(g)~ using mean bond enthalpies: N≡N 944, H–H 436, N–H 388 kJ mol⁻¹.
= -76 kJ mol⁻¹ ;; 944+3*436-6*388
! Broken: 944 + 1308 = 2252. Formed: 6 × 388 = 2328. ΔH = 2252 − 2328 = −76 kJ mol⁻¹.

? A student's value for an enthalpy of combustion is less exothermic than the data-book value. Which is *not* a possible reason?
* The fuel was completely burned
- Heat was lost to the surroundings
- Some fuel evaporated from the burner between weighings
- The copper calorimeter absorbed some heat
! Incomplete combustion lowers the value, but complete combustion is what the definition requires.

? Why is a cooling curve extrapolated back to the time of mixing?
* To correct for heat lost while the reaction was happening
- To find when the reaction finished
- To calculate the specific heat capacity
- To correct for an inaccurate thermometer
! The extrapolated value is the temperature that would have been reached with instant reaction and no heat loss.

@? [2] Explain why the enthalpy change calculated from mean bond enthalpies is different from the value found using enthalpies of formation.
+ Mean bond enthalpies are averages taken from a range of compounds
+ They are not specific to the bonds in the compounds in this reaction
! If any substance is a liquid, you can also say that bond enthalpies apply only to gases.
