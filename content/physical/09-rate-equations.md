---
id: rate-equations
title: Rate equations
short: Rate equations
ref: 3.1.9
level: Year 2
papers: 2, 3
needs: recap-gcse
blurb: Orders, rate constants, the Arrhenius equation and the rate-determining step.
---
## The rate equation
$$\text{rate} = k[A]^m[B]^n$$

- *m* and *n* are the **orders** with respect to A and B. At A-Level they are 0, 1 or 2.
- The **overall order** is *m* + *n*.
- *k* is the **rate constant**. It changes only with temperature, or if you add a catalyst.

Orders come from **experiments**. You can't read them off the balanced equation.

| Order in A | If [A] doubles, rate... |
|---|---|
| 0 | doesn't change |
| 1 | × 2 |
| 2 | × 4 |

## Finding orders from initial rates
::: worked Using a table
| Run | [A] | [B] | Initial rate |
|---|---|---|---|
| 1 | 0.10 | 0.10 | 2.0 × 10⁻³ |
| 2 | 0.20 | 0.10 | 8.0 × 10⁻³ |
| 3 | 0.20 | 0.30 | 2.4 × 10⁻² |

**Runs 1 and 2:** [A] doubles while [B] is fixed, and rate × 4. So the reaction is second order in A.

**Runs 2 and 3:** [B] triples while [A] is fixed, and rate × 3. So it is first order in B.

rate = *k*[A]²[B]. From run 1, *k* = 2.0 × 10⁻³ ÷ (0.10² × 0.10) = 2.0 mol⁻² dm⁶ s⁻¹
:::

### Units of *k*
| Overall order | Units |
|---|---|
| 0 | mol dm⁻³ s⁻¹ |
| 1 | s⁻¹ |
| 2 | mol⁻¹ dm³ s⁻¹ |
| 3 | mol⁻² dm⁶ s⁻¹ |

## Reading graphs
[[fig:rate-graphs]] Top row: concentration against time. Bottom row: rate against concentration.

- The gradient of a tangent to a concentration–time curve is the rate at that moment. At *t* = 0 it is the **initial rate**.
- For zero order, the gradient of the concentration–time graph gives *k* directly.
- For first order, the gradient of the rate–concentration graph is *k*.

::: practical 7: Measuring the rate of a reaction
**(a) An initial rate method**, such as an iodine clock. Vary one concentration at a time, keep the total volume constant by adding water, and time how long the sudden blue-black colour takes to appear. Initial rate is proportional to 1/*t*.

**(b) A continuous monitoring method**, such as measuring the volume of hydrogen given off by magnesium and acid with a gas syringe. You could also follow a colour change with a colorimeter. Draw tangents to find rates at different concentrations.
:::

## The Arrhenius equation
$$k = Ae^{-E_a/RT} \qquad \ln k = -\frac{E_a}{R}\left(\frac{1}{T}\right) + \ln A$$

*A* is the Arrhenius constant. E_a_ must be in **J** mol⁻¹ and *T* in K. As temperature rises, *k* increases exponentially.

[[fig:arrhenius]] A graph of ln *k* against 1/*T* is a straight line.

::: worked Activation energy from a gradient
The gradient of ln *k* against 1/*T* is −6250 K.

E_a_ = 6250 × 8.31 = 51 900 J mol⁻¹ = 51.9 kJ mol⁻¹
:::

## The rate-determining step
Many reactions happen in several steps. The **slowest step** decides the overall rate, so it's called the rate-determining step. The species in the rate equation, with their orders, are the ones that take part **up to and including** that step.

::: worked Matching a mechanism
~2NO + 2H2 -> N2 + 2H2O~ has rate = *k*[NO]²[~H2~].

- Step 1: ~2NO -> N2O2~ (fast)
- Step 2: ~N2O2 + H2 -> H2O + N2O~ (slow)
- Step 3: ~N2O + H2 -> N2 + H2O~ (fast)

Up to and including step 2, there are two NO and one ~H2~, which matches the rate equation. So step 2 is the rate-determining step.
:::

??? Hydrolysis of ~(CH3)3CBr~ has rate = *k*[~(CH3)3CBr~]. What does this tell you about ~OH^-~?
The reaction is zero order in ~OH^-~, so ~OH^-~ isn't involved in the rate-determining step. The C–Br bond breaks first in a slow step.

=== cards
What is the rate constant affected by? :: Temperature (and a catalyst)
What does order of reaction mean? :: The power to which a concentration is raised in the rate equation
Units of *k* for a first order reaction :: s⁻¹
Units of *k* for a second order reaction :: mol⁻¹ dm³ s⁻¹
[A] triples and the rate goes up 9 times. What is the order? :: Second order
What does a horizontal rate–concentration graph mean? :: Zero order
How do you find the initial rate from a concentration–time graph? :: Draw a tangent at t = 0 and find its gradient
Gradient of a graph of ln *k* against 1/*T* :: −E_a_ ÷ R
Intercept of a graph of ln *k* against 1/*T* :: ln A
What is the rate-determining step? :: The slowest step in the mechanism
Which species appear in the rate equation? :: Those involved up to and including the rate-determining step
Why is the total volume kept constant in clock experiments? :: So that the concentration of each reactant is proportional to the volume used

=== questions
? For rate = *k*[P][Q]², what happens to the rate if both concentrations double?
* It increases 8 times
- It increases 4 times
- It increases 6 times
- It increases 2 times
! 2 × 2² = 8

? What are the units of *k* for rate = *k*[X]²[Y]?
* mol⁻² dm⁶ s⁻¹
- mol⁻¹ dm³ s⁻¹
- mol² dm⁻⁶ s⁻¹
- s⁻¹
! mol dm⁻³ s⁻¹ ÷ (mol dm⁻³)³ = mol⁻² dm⁶ s⁻¹

#? [2] rate = *k*[A][B]. When [A] = 0.0500 and [B] = 0.200 mol dm⁻³, the rate is 3.60 × 10⁻⁴ mol dm⁻³ s⁻¹. Calculate *k*.
= 0.036 mol⁻¹ dm³ s⁻¹ ;; 3.6e-4/(0.05*0.2)
! k = 3.60 × 10⁻⁴ ÷ (0.0500 × 0.200) = 0.0360 mol⁻¹ dm³ s⁻¹

#? [3] A graph of ln *k* against 1/*T* has a gradient of −1.12 × 10⁴ K. Calculate the activation energy in kJ mol⁻¹. (*R* = 8.31)
= 93.1 kJ mol⁻¹ ;; 1.12e4*8.31/1000
! Ea = 1.12 × 10⁴ × 8.31 = 93 072 J mol⁻¹ = 93.1 kJ mol⁻¹

#? [3] Calculate *k* at 310 K when A = 4.50 × 10¹² s⁻¹ and E_a_ = 85.0 kJ mol⁻¹. (*R* = 8.31)
= 0.0210 s⁻¹ ;; 4.5e12*exp(-85000/(8.31*310))
! Ea ÷ RT = 85 000 ÷ (8.31 × 310) = 32.996. k = 4.50 × 10¹² × e⁻³²·⁹⁹⁶ = 0.0210 s⁻¹.

? A concentration–time graph is a straight line sloping down. What is the order with respect to that reactant?
* Zero
- First
- Second
- It can't be known from the graph
! A constant gradient means the rate doesn't depend on concentration.

? For ~X + 2Y -> Z~, rate = *k*[X][Y]. Which could be the rate-determining step?
* ~X + Y -> XY~, as the first step
- ~X + 2Y -> Z~, in a single step
- ~2Y -> Y2~, as the first step
- ~X -> W~, as the first step
! One X and one Y must have reacted by the end of the slow step.

@? [4] Describe how you would use a graph to find the activation energy of a reaction.
+ Measure the rate constant, or rate, at several different temperatures
+ Plot ln *k* against 1/*T*, with *T* in kelvin
+ Find the gradient of the straight line
+ E_a_ = −gradient × *R*
! Rate or 1/t can replace k if the concentrations are the same in every run.

? Experiment 1: [A] = 0.10, [B] = 0.10, rate = 2.0 × 10⁻⁴. Experiment 2: [A] = 0.20, [B] = 0.10, rate = 8.0 × 10⁻⁴. Experiment 3: [A] = 0.20, [B] = 0.30, rate = 2.4 × 10⁻³. What is the rate equation?
* rate = *k*[A]²[B]
- rate = *k*[A][B]
- rate = *k*[A][B]²
- rate = *k*[A]²[B]²
! Doubling [A] makes the rate 4 times larger, so it's second order. Tripling [B] makes it 3 times larger, so it's first order.

? A rate–concentration graph is a straight line through the origin. What is the order with respect to that reactant?
* First
- Zero
- Second
- Third
! Rate is proportional to concentration. A zero-order graph would be a horizontal line.

? Which change increases the value of the rate constant, *k*?
* Raising the temperature
- Raising the concentration of a reactant
- Raising the pressure of the gases
- Using a larger volume of solution
! *k* depends on temperature and activation energy, not on concentration.

? For ~CH3COCH3 + I2 -> CH3COCH2I + HI~, rate = *k*[~CH3COCH3~][~H^+~]. What does this show?
* Iodine takes part only after the rate-determining step
- Iodine is a catalyst
- ~H^+~ ions are used up in the reaction
- The reaction happens in one step
! Iodine is zero order, so it isn't involved in or before the slowest step. ~H^+~ is in the rate equation but not in the overall equation, so it is a catalyst.

#? [2] rate = *k*[A]²[B]. When [A] = 0.10 and [B] = 0.10 mol dm⁻³, the rate is 2.0 × 10⁻⁴ mol dm⁻³ s⁻¹. Calculate *k*.
= 0.20 mol⁻² dm⁶ s⁻¹ ;; 2e-4/(0.1*0.1*0.1)
! *k* = 2.0 × 10⁻⁴ ÷ (0.10² × 0.10) = 0.20 mol⁻² dm⁶ s⁻¹.

#? [2] rate = *k*[P]² and *k* = 0.150 mol⁻¹ dm³ s⁻¹. Calculate [P] in mol dm⁻³ when the rate is 5.40 × 10⁻⁴ mol dm⁻³ s⁻¹.
= 0.0600 mol dm⁻³ ;; sqrt(5.4e-4/0.15)
! [P]² = 5.40 × 10⁻⁴ ÷ 0.150 = 3.60 × 10⁻³, so [P] = 0.0600.

#? [4] *k* = 1.20 × 10⁻⁴ s⁻¹ at 300 K and 4.80 × 10⁻⁴ s⁻¹ at 320 K. Calculate the activation energy in kJ mol⁻¹. (*R* = 8.31)
= 55.3 kJ mol⁻¹ ;; 8.31*ln(4)/(1/300-1/320)/1000
! ln(*k*₂ ÷ *k*₁) = (E_a_ ÷ *R*)(1/*T*₁ − 1/*T*₂). ln 4 = 1.386 and the bracket is 2.083 × 10⁻⁴. E_a_ = 8.31 × 1.386 ÷ 2.083 × 10⁻⁴ = 55 300 J mol⁻¹.

#? [3] A reaction has E_a_ = 60.0 kJ mol⁻¹ and *k* = 2.50 × 10⁻³ s⁻¹ at 298 K. Calculate the Arrhenius constant, A, in s⁻¹. (*R* = 8.31)
= 8.33e7 s⁻¹ ;; 2.5e-3*exp(60000/(8.31*298))
! A = *k* × $e^{E_a/RT}$. E_a_ ÷ *RT* = 60 000 ÷ (8.31 × 298) = 24.23. A = 2.50 × 10⁻³ × $e^{24.23}$ = 8.33 × 10⁷ s⁻¹.

#? [4] At what temperature, in K, is *k* = 0.0500 s⁻¹ for a reaction with A = 2.00 × 10¹¹ s⁻¹ and E_a_ = 75.0 kJ mol⁻¹? (*R* = 8.31)
= 311 K ;; 75000/(8.31*ln(2e11/0.05))
! E_a_ ÷ *RT* = ln(A ÷ *k*) = ln(4.00 × 10¹²) = 29.02. *T* = 75 000 ÷ (8.31 × 29.02) = 311 K.

@? [5] Describe how an iodine clock method can be used to find the order with respect to iodide ions in ~H2O2 + 2H^+ + 2I^- -> I2 + 2H2O~.
+ Mix the acid, potassium iodide, starch and a small fixed amount of sodium thiosulfate, then add hydrogen peroxide and start timing
+ Time how long it takes for the blue-black colour to appear
+ Repeat with different volumes of potassium iodide, adding water to keep the total volume the same
+ Keep the temperature and all other concentrations constant
+ Use 1/*t* as a measure of the initial rate, and plot it against [~I^-~] (or log rate against log [~I^-~], where the gradient is the order)
! The colour appears once the iodine has used up all the thiosulfate.

@? [3] For ~NO2(g) + CO(g) -> NO(g) + CO2(g)~, rate = *k*[~NO2~]². Suggest a two-step mechanism, and show which step is the slower one.
+ Step 1: ~2NO2 -> NO3 + NO~
+ Step 2: ~NO3 + CO -> NO2 + CO2~
+ Step 1 is the rate-determining step, because it involves two ~NO2~ molecules and no CO
! The two steps must add up to the overall equation.

@? [2] In a rate experiment, one reactant is often used in large excess. Explain why.
+ Its concentration stays almost constant during the reaction
+ So any change in rate is caused only by the other reactant
! The excess reactant then looks as if it were zero order.

@? [2] Describe how to find the initial rate from a graph of concentration against time.
+ Draw a tangent to the curve at time zero
+ Find its gradient (ignore the negative sign)
! Use a large triangle to reduce the uncertainty in the gradient.
