---
id: friction
title: Resolving forces and friction
short: Friction
ref: M8.2–M8.6
level: Year 2
needs: gcse-trig
blurb: Splitting forces into parts, slopes, and the friction model.
---
## Resolving forces
>> A slanted pull does two jobs: some of it goes along and some goes up. Split it into those two parts. The part next to the angle is cos and the other one is sin.
<< resolve, soh
A force $F$ at angle $\theta$ to a direction has a part $F\cos\theta$ in that direction and $F\sin\theta$ at right angles to it.

::: worked A sledge
A 20 kg sledge is pulled by a 60 N force at 25° above the horizontal.

Along: $60\cos25^\circ=54.4$ N

Up: $60\sin25^\circ=25.4$ N, so $R=20g-25.4=170.6$ N, less than the weight.
:::

## Forces on a slope
>> On a slope, tilt your head. Work along the slope and straight into it. Gravity splits into two: one part drags the block down the slope and the other presses it in.
<< resolve, weight, reaction
[[fig:slope]]

- Down the slope: $mg\sin\theta$
- Into the slope: $mg\cos\theta$

[[fig:derive slope-weight]]

If nothing else acts, $R=mg\cos\theta$. On a smooth slope, $a=g\sin\theta$.

::: mistake Which is sin?
Test it with a flat slope. If $\theta=0$, nothing pulls the block along, and $\sin0=0$. So the part down the slope is the sin one.
:::

## The friction model
>> Friction matches your push up to a limit. Push gently and nothing moves. Push harder and friction pushes back harder, until it can't any more. The limit is bigger on rough surfaces and when things are pressed together hard.
<< frictionf, reaction
$$F\le\mu R$$

$\mu$ is the **coefficient of friction**: 0 for a smooth surface, bigger for a rougher one.

- **Moving**, or just about to move (**limiting equilibrium**): $F=\mu R$.
- **At rest** and not about to move: find $F$ from the balance of forces. It's less than $\mu R$.

Friction acts against the motion, or against the way it *would* move.

::: worked Sliding down
A block slides down a rough slope at 30°, with $\mu=0.2$.

$R=mg\cos30^\circ$

$mg\sin30^\circ-0.2mg\cos30^\circ=ma$

$a=9.8(0.5-0.1732)=3.2$ m s⁻². The mass cancels.
:::

## About to slip
>> Tilt a slope slowly. At some angle the block is just about to go. At that moment the pull down the slope exactly equals the most that friction can do, and the mass cancels out.
<< frictionf, resolve
On a slope with only weight, $R$ and friction, it's about to slip when

$$\mu=\tan\theta$$

[[fig:derive mu-tan]]

If $\tan\theta>\mu$, it slides. To decide if something stays still, compare the friction **needed** with the most available, $\mu R$.

=== cards
Part of a force $F$ along a direction at angle $\theta$ to it :: $F\cos\theta$
Part of the weight down a slope :: $mg\sin\theta$
Part of the weight into a slope :: $mg\cos\theta$
Friction when something is sliding :: $F=\mu R$
Friction in general :: $F\le\mu R$
What is limiting equilibrium? :: It's at rest but about to move, so $F=\mu R$
$\mu$ when a block on a slope is about to slip :: $\tan\theta$
Acceleration down a smooth slope :: $g\sin\theta$
Which way does friction act? :: Against the motion, or against the way it would move
What is $\mu$ for a smooth surface? :: 0
What does pulling upwards at an angle do to $R$? :: Makes it smaller

=== questions
? A box is at rest on a rough floor. $\mu R=40$ N and someone pushes it with 25 N. What is the friction force?
* 25 N
- 40 N
- 15 N
- 65 N
! It doesn't move, so friction balances the push. 25 is less than 40.
> Does it move?

? A block of mass $m$ is on a slope at angle $\theta$, with no other pushes or pulls. What is the normal reaction?
* $mg\cos\theta$
- $mg$
- $mg\sin\theta$
- $mg\tan\theta$
! It balances the part of the weight into the slope.
> Resolve at right angles to the slope.

? A block slides down a rough slope at constant speed. What does this tell you?
* $\mu=\tan\theta$
- $\mu=0$
- $\mu<\tan\theta$
- $\mu>\tan\theta$
! No acceleration, so $mg\sin\theta=\mu mg\cos\theta$.
> The forces along the slope balance.

#? [3] An 8 kg block on a rough horizontal floor is pushed by a horizontal force of 40 N. $\mu=0.3$. Find the acceleration, to 2 significant figures.
= 2.1 m s⁻² ;; (40-.3*8*9.8)/8
! $R=8g=78.4$, $F=23.52$
! $40-23.52=8a$
> Find $R$, then friction, then use $F=ma$.

#? [3] A block is on the point of slipping down a slope at 22°. Find $\mu$ to 2 significant figures.
= 0.40 ;; tan(22*deg)
! $\mu=\tan22^\circ=0.404$
> Limiting equilibrium on a slope.

#? [5] A 5 kg box is pulled along a rough floor by a rope at 30° above the horizontal with tension 25 N. $\mu=0.25$. Find the acceleration, to 2 significant figures.
= 2.5 m s⁻² ;; (25*cos(30*deg)-.25*(49-12.5))/5
! $R=5g-25\sin30^\circ=36.5$
! $25\cos30^\circ-0.25\times36.5=5a$
> The rope lifts a little, so $R$ isn't $mg$.

#? [4] A block slides from rest down a smooth slope at 35°. Find how long it takes to go 4 m, to 2 significant figures.
= 1.2 s ;; sqrt(8/(9.8*sin(35*deg)))
! $a=g\sin35^\circ=5.62$ and $4=\frac12at^2$
> Find $a$, then use suvat.

#? [5] A 2 kg block is pushed up a rough slope at 20° by a force of 18 N along the slope. $\mu=0.4$. Find the acceleration, to 2 significant figures.
= 2.0 m s⁻² ;; (18-19.6*sin(20*deg)-.4*19.6*cos(20*deg))/2
! $R=2g\cos20^\circ=18.42$
! $18-2g\sin20^\circ-0.4R=2a$
> Friction and part of the weight both act down the slope.

@? [6] A 10 kg crate is at rest on a rough slope at angle $\alpha$, where $\tan\alpha=\frac34$. It's held by a horizontal force $P$ and is on the point of slipping down. $\mu=0.5$. Find $P$.
+ $\sin\alpha=\frac35$, $\cos\alpha=\frac45$
+ At right angles to the slope: $R=10g\cos\alpha+P\sin\alpha$
+ Along the slope: $P\cos\alpha+F=10g\sin\alpha$
+ $F=0.5R$
+ $0.8P+0.5(78.4+0.6P)=58.8$
+ $1.1P=19.6$, so $P=18$ N
! Friction acts up the slope, because the crate is about to go down.
> A horizontal push also presses the crate into the slope.

@? [7] A particle is sent up a rough slope at 10 m s⁻¹. The slope is at 30° and $\mu=\frac{1}{4}$. Find how far it goes up the slope, and show that it slides back down.
+ $R=mg\cos30^\circ$
+ $-mg\sin30^\circ-\frac14mg\cos30^\circ=ma$
+ $a=-7.02$
+ $0=100+2(-7.02)s$
+ $s=7.1$ m
+ At the top, the pull down the slope is $0.5mg$ and the most friction can be is $0.217mg$
+ $0.5mg>0.217mg$, so it slides back down
! On the way up, friction acts down the slope.
> Which way does friction act while it's going up?
