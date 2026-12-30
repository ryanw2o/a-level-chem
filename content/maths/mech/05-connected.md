---
id: connected-particles
title: Connected particles
short: Connected particles
ref: M8.5
level: Year 1
needs: gcse-equations
blurb: Cars and trailers, lifts, and strings over pulleys.
---
## Towing
>> A car and a trailer move together, so they have the same acceleration. You can look at both as one lump, or at each one separately. In the lump, the rope's pull cancels out. To find it, look at just one of them.
<< newton, tension
- **Whole system:** use the total mass. The tension is inside the system, so leave it out.
- **One part:** include the tension.

::: worked Car and trailer
A 1000 kg car pulls a 400 kg trailer. The driving force is 3500 N. The resistances are 500 N on the car and 200 N on the trailer.

**System:** $3500-700=1400a$, so $a=2$ m s⁻².

**Trailer:** $T-200=400\times2$, so $T=1000$ N.
:::

## Strings and pulleys
>> The string pulls equally hard at both ends. One side goes up while the other comes down, at the same rate. Write $F=ma$ for each one, taking the way it moves as positive. Then add the equations and the tension disappears.
<< tension, newton, simul
[[fig:pulley]]

::: worked Two hanging masses
5 kg and 3 kg hang on either side of a smooth pulley.

$5g-T=5a$

$T-3g=3a$

Add: $2g=8a$, so $a=2.45$ m s⁻² and $T=3(9.8+2.45)=36.75\approx37$ N.
:::

[[fig:derive pulley]]

The force of the string on a pulley with both parts vertical is $2T$ downwards. If one part is horizontal, it's $\sqrt2\,T$ at 45°.

## When the string goes slack
>> When one mass hits the floor, it stops pulling. The other one is already moving, so it carries on by itself with only gravity acting, until it stops and falls back.
<< suvat, tension
1. Find $a$, then use suvat to get the speed when the first mass lands.
2. From then on, the other mass moves freely with $a=-g$ (or with friction only, if it's on a table).
3. Use suvat again for the extra distance.

=== cards
Why do two objects joined by an inextensible string have the same acceleration? :: The string doesn't stretch
Why do you leave out the tension for a whole system? :: It's an internal force. The two pulls cancel
How do you find a tension after you know $a$? :: Use $F=ma$ for one object only
Force on a pulley with both parts of the string vertical :: $2T$ downwards
Force on a pulley with one part horizontal and one vertical :: $\sqrt2\,T$ at 45°
What happens to the tension when one mass hits the floor? :: It becomes 0
Acceleration of the mass that's still rising after the string goes slack :: $g$ downwards

=== questions
? A 2 kg mass and a 6 kg mass hang over a smooth pulley and are let go. Which equation is right for the 6 kg mass?
* $6g-T=6a$
- $T-6g=6a$
- $6g-T=8a$
- $6g-2g=6a$
! It moves down, so down is positive.
> Which way does it move?

? A car pulls a trailer at constant speed. The trailer's resistance is 150 N. What is the tension in the tow bar?
* 150 N
- 0
- More than 150 N
- Less than 150 N
! With no acceleration, the forces on the trailer balance.
> What is $a$?

? In a pulley question, which word lets you say that the tension is the same on both sides?
* Smooth pulley
- Inextensible string
- Particle
- Rough table
! Inextensible is for equal accelerations.
> What could make the tensions different?

#? [3] A 1200 kg car tows a 600 kg caravan. The driving force is 4000 N and the total resistance is 1300 N. Find the acceleration.
= 1.5 m s⁻² ;; 2700/1800
! $4000-1300=1800a$
> Treat them as one object.

#? [3] A car tows a 600 kg caravan. The caravan has a resistance of 500 N and accelerates at 1.5 m s⁻². Find the tension in the tow bar.
= 1400 N ;; 600*1.5+500
! $T-500=600\times1.5$
> Look only at the caravan.

#? [4] Masses of 4 kg and 6 kg hang on either side of a smooth pulley. Find the tension in the string, to 2 significant figures.
= 47 N ;; 4*(9.8+1.96)
! $2g=10a$, so $a=1.96$
! $T=4(9.8+1.96)=47.04$
> Find $a$ first by adding the two equations.

#? [4] A 3 kg block on a smooth table is joined by a string over a smooth pulley to a hanging 2 kg mass. Find the acceleration, to 2 significant figures.
= 3.9 m s⁻² ;; 2*9.8/5
! $2g-T=2a$ and $T=3a$, so $2g=5a$
> The table is smooth, so only the tension pulls the block.

@? [8] Particles of mass 5 kg and 2 kg are joined by a string over a smooth pulley. The 5 kg particle is 1.5 m above the floor when they're let go. Find the acceleration, the speed of the 5 kg particle when it lands, and the greatest height the 2 kg particle reaches above its starting position. It doesn't reach the pulley.
+ $5g-T=5a$ and $T-2g=2a$
+ $3g=7a$
+ $a=4.2$ m s⁻²
+ $v^2=2\times4.2\times1.5=12.6$
+ $v=3.5$ m s⁻¹ (3.55)
+ Then for the 2 kg particle, $0=12.6-19.6s$
+ $s=0.643$ m
+ Total $1.5+0.643=2.1$ m
! Use $v^2=12.6$ and not the rounded speed.
> There are two stages. What happens to the string after the first?

@? [5] A lift of mass 600 kg carries a 75 kg person. The lift accelerates upwards at 0.8 m s⁻². Find the tension in the cable and the force of the person on the floor.
+ System: $T-675g=675\times0.8$
+ $T=7155$, so 7200 N (2 s.f.)
+ Person: $R-75g=75\times0.8$
+ $R=795$ N
+ By Newton's third law, the person pushes on the floor with 795 N, so 800 N (2 s.f.)
! Use the whole system for the cable and the person alone for the floor.
> The cable holds everything up.
