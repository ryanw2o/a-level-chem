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
