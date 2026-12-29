---
id: equilibria
title: Chemical equilibria and Kc
short: Equilibria and Kc
ref: 3.1.6
level: Year 1
papers: 1, 2, 3
needs: haber
blurb: Dynamic equilibrium, Le Chatelier's principle, industrial compromises and calculating Kc.
---
## Dynamic equilibrium
In a reversible reaction in a closed system, equilibrium is reached when:
- the **forward and reverse reactions proceed at equal rates**, and
- the **concentrations of reactants and products remain constant**.

[[fig:equilibrium]] The rates become equal. The concentrations become constant, but they don't have to be equal.

::: mistake "The concentrations are the same"
At equilibrium the concentrations are *constant*, not *equal to each other*.
:::

## Le Chatelier's principle
When a system at equilibrium is changed, the position of equilibrium shifts in the direction that **opposes the change**.

| Change | Equilibrium shifts | Effect on Kc |
|---|---|---|
| Add a reactant | To the right, to use it up | None |
| Raise the pressure | To the side with fewer moles of gas | None |
| Raise the temperature | In the endothermic direction | Changes |
| Add a catalyst | No shift. Equilibrium is reached sooner | None |

::: tip A three-part answer for pressure
State the numbers of moles of gas on each side, say which side has fewer, then say that the equilibrium shifts that way **to oppose the increase in pressure** (or to lower the pressure).
:::

You can watch a shift in a test tube. Adding concentrated HCl to blue ~[Cu(H2O)6]^2+~ turns the solution yellow-green, and adding water turns it blue again.

~~ [Cu(H2O)6]^2+(aq) + 4Cl^-(aq) <=> [CuCl4]^2-(aq) + 6H2O(l)

## Industrial compromises
Many industrial processes have an exothermic forward reaction with fewer moles of gas on the right. Two examples are methanol from ~CO + 2H2 <=> CH3OH~ and ethanol from ~C2H4 + H2O <=> C2H5OH~.
- **Temperature:** a low temperature gives a high yield but a slow rate, so a compromise is chosen.
- **Pressure:** a high pressure gives a high yield and rate but costs more in energy and equipment, so a compromise is chosen.

## The equilibrium constant, Kc
For the homogeneous reaction ~aA + bB <=> cC + dD~:

$$K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}$$

Square brackets mean equilibrium concentration in mol dm⁻³. The units change from reaction to reaction, so work them out each time. Only **temperature** changes the value of Kc.

- If the forward reaction is **exothermic**, raising the temperature **lowers** Kc.
- If the forward reaction is **endothermic**, raising the temperature **raises** Kc.

::: worked Calculating Kc with an ICE table
0.500 mol of ~CO~ and 1.00 mol of ~H2~ are mixed in a 2.00 dm³ vessel. At equilibrium there is 0.200 mol of ~CH3OH~. ~CO + 2H2 <=> CH3OH~

1. CO: 0.500 − 0.200 = 0.300 mol
2. ~H2~: 1.00 − (2 × 0.200) = 0.600 mol
3. Divide by 2.00 dm³: [CO] = 0.150, [~H2~] = 0.300, [~CH3OH~] = 0.100 mol dm⁻³
4. Kc = 0.100 ÷ (0.150 × 0.300²) = 7.41 mol⁻² dm⁶
:::

::: key When volume cancels
If there are equal numbers of moles on both sides, volume cancels and Kc has no units. You must still show *V* in your working, for example (0.20/*V*).
:::

A classic practical finds Kc for ~CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O~. The mixture is left with an acid catalyst for about a week, then titrated with NaOH. Subtract the volume that reacted with the catalyst to find the ethanoic acid left.

=== cards
Two features of a dynamic equilibrium :: Forward and reverse rates are equal, and concentrations stay constant
State Le Chatelier's principle :: If a system at equilibrium is changed, the position of equilibrium shifts to oppose the change
What is the only thing that changes the value of Kc? :: Temperature
Effect of a catalyst on the position of equilibrium :: None. It speeds up both reactions equally.
Forward reaction is exothermic. What happens to Kc when temperature rises? :: Kc decreases
Units of concentration in a Kc expression :: mol dm⁻³
When does Kc have no units? :: When there are equal numbers of moles on each side of the equation
What does homogeneous mean? :: All reactants and products are in the same phase
What colour change shows ~[Cu(H2O)6]^2+~ turning into ~[CuCl4]^2-~? :: Blue to yellow-green
Why is a compromise temperature used for an exothermic industrial reaction? :: A lower temperature gives a better yield but too slow a rate

=== questions
? Which change shifts the equilibrium ~2SO2(g) + O2(g) <=> 2SO3(g)~, with Δ*H* negative, to the right?
* Lowering the temperature
- Lowering the pressure
- Adding a catalyst
- Removing oxygen
! The forward reaction is exothermic, so a lower temperature favours it.

? For ~H2(g) + I2(g) <=> 2HI(g)~, what happens when the pressure is doubled at constant temperature?
* The position of equilibrium does not change
- The position moves to the right
- The position moves to the left
- Kc doubles
! There are two moles of gas on each side.

#? [2] At equilibrium, [~N2O4~] = 0.0400 mol dm⁻³ and [~NO2~] = 0.0120 mol dm⁻³ for ~N2O4 <=> 2NO2~. Calculate Kc.
= 0.0036 mol dm⁻³ ;; 0.012*0.012/0.04
! Kc = [~NO2~]² ÷ [~N2O4~] = 0.0120² ÷ 0.0400 = 3.60 × 10⁻³ mol dm⁻³

#? [4] 1.00 mol of ethanoic acid and 1.00 mol of ethanol react. At equilibrium, 0.667 mol of ethyl ethanoate has formed. Calculate Kc.
= 4.01 ;; (0.667*0.667)/((1-0.667)*(1-0.667))
! Acid and alcohol = 0.333 mol each. Water = 0.667 mol. V cancels. Kc = 0.667² ÷ 0.333² = 4.01 (no units).

? What are the units of Kc for ~N2(g) + 3H2(g) <=> 2NH3(g)~?
* mol⁻² dm⁶
- mol² dm⁻⁶
- mol dm⁻³
- no units
! (mol dm⁻³)² ÷ (mol dm⁻³)⁴ = (mol dm⁻³)⁻² = mol⁻² dm⁶

? The value of Kc for a reaction falls as the temperature rises. What does this show?
* The forward reaction is exothermic
- The forward reaction is endothermic
- The reaction has stopped
- There are more moles of gas on the right
! Raising the temperature has favoured the endothermic, reverse direction.

@? [3] State and explain the effect of increasing the pressure on the yield of methanol in ~CO(g) + 2H2(g) <=> CH3OH(g)~.
+ The yield increases
+ There are 3 moles of gas on the left and 1 on the right
+ The equilibrium shifts to the right to oppose the increase in pressure
! Mentioning only "fewer moles" without the opposing idea often loses a mark.

? What is the effect of a catalyst on a reversible reaction in a closed container?
* Equilibrium is reached sooner, and Kc stays the same
- Equilibrium is reached sooner, and Kc increases
- The yield of product increases, and Kc stays the same
- The forward reaction speeds up, but the reverse doesn't
! A catalyst speeds up both directions equally.

? Kc for a reaction is 0.25 at a certain temperature. What is Kc for the reverse reaction at the same temperature?
* 4.0
- −0.25
- 0.25
- 0.50
! The expression is turned upside down, so it is 1 ÷ 0.25.

? Sodium hydroxide is added to an orange mixture at equilibrium: ~2CrO4^2- + 2H^+ <=> Cr2O7^2- + H2O~. ~CrO4^2-~ is yellow and ~Cr2O7^2-~ is orange. What happens?
* It turns yellow, because the equilibrium shifts to replace ~H^+~
- It turns a deeper orange, because the equilibrium shifts to use up ~OH^-~
- It turns yellow, because Kc decreases
- Nothing, because ~OH^-~ isn't in the equation
! ~OH^-~ removes ~H^+~, so the equilibrium shifts left. Kc changes only with temperature.

? Which statement is true of any reaction at equilibrium?
* The forward and reverse reactions have the same rate
- The concentrations of reactants and products are equal
- Both reactions have stopped
- Kc is equal to 1
! Concentrations stay constant, but they don't have to be equal.

#? [4] A 5.00 dm³ flask contains 0.200 mol of ~SO2~, 0.150 mol of ~O2~ and 0.600 mol of ~SO3~ at equilibrium. ~2SO2 + O2 <=> 2SO3~. Calculate Kc.
= 300 mol⁻¹ dm³ ;; (0.12*0.12)/(0.04*0.04*0.03)
! Concentrations are 0.0400, 0.0300 and 0.120 mol dm⁻³. Kc = 0.120² ÷ (0.0400² × 0.0300) = 300 mol⁻¹ dm³.

#? [5] 1.00 mol of ~N2~ and 3.00 mol of ~H2~ are mixed in a 2.00 dm³ flask. At equilibrium there is 0.400 mol of ~NH3~. ~N2 + 3H2 <=> 2NH3~. Calculate Kc.
= 0.0579 mol⁻² dm⁶ ;; (0.2*0.2)/(0.4*1.2*1.2*1.2)
! At equilibrium ~N2~ = 0.800 mol and ~H2~ = 2.40 mol. Concentrations: ~N2~ 0.400, ~H2~ 1.20, ~NH3~ 0.200. Kc = 0.200² ÷ (0.400 × 1.20³) = 0.0579.

#? [3] For ~H2(g) + I2(g) <=> 2HI(g)~, Kc = 54.0. At equilibrium [~H2~] = 0.0200 and [~I2~] = 0.0300 mol dm⁻³. Calculate [HI] in mol dm⁻³.
= 0.180 mol dm⁻³ ;; sqrt(54*0.02*0.03)
! [HI]² = 54.0 × 0.0200 × 0.0300 = 0.0324, so [HI] = 0.180.

#? [2] 0.500 mol of ~PCl5~ is heated. At equilibrium 0.150 mol of ~PCl5~ is left. ~PCl5(g) <=> PCl3(g) + Cl2(g)~. Calculate the total amount of gas at equilibrium, in mol.
= 0.850 mol ;; 0.15+0.35+0.35
! 0.350 mol of ~PCl5~ has reacted, so there is 0.350 mol of each product. The total is 0.150 + 0.350 + 0.350.

@? [4] Methanol is made from carbon monoxide and hydrogen in an exothermic reaction at about 250 °C. Explain why this temperature is described as a compromise.
+ A lower temperature would shift the equilibrium in the exothermic (forward) direction and give a higher yield
+ But a lower temperature would make the reaction too slow
+ A higher temperature would be faster, but the yield would be lower
+ So 250 °C gives a reasonable yield at a reasonable rate
! "Compromise" questions always need both the yield and the rate.

@? [2] You can calculate Kc for making an ester from an acid and an alcohol without knowing the volume of the mixture. Explain why.
+ There are the same number of moles on each side of the equation
+ So the volumes cancel in the Kc expression
! For the same reason, this Kc has no units.

@? [3] ~N2O4(g) <=> 2NO2(g)~, Δ*H* = +57 kJ mol⁻¹. ~N2O4~ is colourless and ~NO2~ is brown. State and explain what you see when a sealed tube of the mixture is cooled.
+ The brown colour gets paler
+ The equilibrium shifts in the exothermic direction, to the left
+ This opposes the decrease in temperature
! Name the direction and say what the shift opposes.

@? [5] Describe how to find Kc for ~CH3COOC2H5 + H2O <=> CH3COOH + C2H5OH~, using hydrochloric acid as a catalyst and sodium hydroxide solution for a titration.
+ Mix known amounts of the ester, water and hydrochloric acid in a sealed flask
+ Leave it at constant temperature for about a week to reach equilibrium
+ Titrate a sample with standard sodium hydroxide using phenolphthalein
+ Subtract the amount of hydrochloric acid to find the amount of ethanoic acid at equilibrium
+ Work out the other amounts from the equation and put them into the Kc expression
! The flask is sealed so that the volatile ester and ethanol can't escape.
