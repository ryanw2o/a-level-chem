---
id: variable-acceleration
title: Variable acceleration
short: Variable acceleration
ref: M7.4
level: Year 1
needs: gcse-equations
blurb: Using calculus when the acceleration changes.
---
## Differentiating to get velocity and acceleration
>> Velocity is how fast your position changes, and acceleration is how fast your velocity changes. "How fast it changes" means differentiate.
<< deriv, dispvel, accel
$$v=\frac{ds}{dt}\qquad a=\frac{dv}{dt}=\frac{d^2s}{dt^2}$$

::: worked Three questions in one
$s=t^3-6t^2+9t$ metres.

$v=3t^2-12t+9=3(t-1)(t-3)$, so it's at rest at $t=1$ and $t=3$.

$a=6t-12$, so the acceleration is 0 at $t=2$.
:::

- **At rest** means $v=0$.
- **Greatest or least velocity** is where $a=0$.

## Integrating to go back
>> Going the other way, integrate. Every time you integrate you get a $+c$. Use what you know about the start to find it.
<< integ, plusc
$$v=\int a\,dt\qquad s=\int v\,dt$$

::: worked Finding the constant
$a=6t-4$, and $v=5$ when $t=0$.

$v=3t^2-4t+c$. At $t=0$, $c=5$, so $v=3t^2-4t+5$.
:::

::: mistake Using suvat
If $a$ has a $t$ in it, it isn't constant and suvat gives the wrong answer.
:::

## Distance travelled
>> If you walk 10 m forwards and 4 m back, your displacement is 6 m but you've walked 14 m. So check whether the object turns round, and add up each part separately.
<< limits, dispvel
1. Solve $v=0$ to find when it changes direction.
2. Integrate $v$ over each part.
3. Make every part positive and add.

[[fig:plot 0 4.4 -5 11 | a 0 1 3x^2-12x+9 | a 1 3 3x^2-12x+9 | a 3 4 3x^2-12x+9 | f 3x^2-12x+9 | ax t ; v | t 2 -1.5 backwards | alt Velocity–time graph of v = 3t² − 12t + 9, above the axis until t = 1, below it until t = 3, then above again]] The area below the axis is distance travelled backwards.

=== cards
$v$ from $s$ :: $\dfrac{ds}{dt}$
$a$ from $s$ :: $\dfrac{d^2s}{dt^2}$
$s$ from $v$ :: $\displaystyle\int v\,dt$
What does "at rest" mean? :: $v=0$
When is the velocity greatest or least? :: When $a=0$, or at an end of the time interval
How do you find the total distance when an object turns round? :: Split at $v=0$ and add the size of each part
How do you know you can't use suvat? :: The acceleration depends on $t$

=== questions
? $v=4t-t^2$. When is the velocity greatest?
* $t=2$
- $t=4$
- $t=0$
- $t=8$
! $a=4-2t=0$
> The acceleration is 0 then.

? $s=2t^3$. What is the acceleration when $t=3$?
* 36 m s⁻²
- 54 m s⁻²
- 12 m s⁻²
- 18 m s⁻²
! $v=6t^2$ and $a=12t$
> Differentiate twice.

? $a=6t$ and the particle starts from rest at $O$. What is $s$?
* $s=t^3$
- $s=3t^2$
- $s=6$
- $s=3t^3$
! $v=3t^2$, then $s=t^3$. Both constants are 0.
> Integrate twice.

#? [3] $v=3t^2-10t+3$ m s⁻¹. Find the displacement between $t=0$ and $t=4$.
= -4 m ;; I(t=>3*t*t-10*t+3,0,4)
! $\left[t^3-5t^2+3t\right]_0^4=64-80+12=-4$
> Integrate with limits.

#? [4] $a=12-6t$ and $v=0$ when $t=0$. Find the greatest velocity.
= 12 m s⁻¹ ;; 24-12
! $v=12t-3t^2$, and $a=0$ at $t=2$
> When is $a=0$?

#? [5] $v=t^2-5t+4$ m s⁻¹. Find the total distance travelled from $t=0$ to $t=4$, to 3 significant figures.
= 6.33 m ;; I(t=>t*t-5*t+4,0,1)-I(t=>t*t-5*t+4,1,4)
! It turns at $t=1$ (and $t=4$).
! $\frac{11}{6}$ forwards and $\frac{9}{2}$ back: $\frac{19}{3}$
> Find when $v=0$.

#? [4] $s=t^2e^{-t}$ metres. Find the time, after $t=0$, when the particle is at rest.
= 2 s ;; 2
! $v=2te^{-t}-t^2e^{-t}=te^{-t}(2-t)$
> Use the product rule.

@? [6] A particle moves so that $v=6t-2t^2$ m s⁻¹ for $t\ge0$. Find its greatest speed in the positive direction, and when it returns to its starting point.
+ $a=6-4t=0$
+ $t=1.5$
+ $v=9-4.5=4.5$ m s⁻¹
+ $s=3t^2-\frac23t^3$
+ $s=0$: $t^2\left(3-\frac23t\right)=0$
+ $t=4.5$ s
! Back at the start means $s=0$, not $v=0$.
> Two parts: one needs $a$ and the other needs $s$.

@? [5] $a=\frac{4}{\sqrt t}$ m s⁻² for $t>0$. When $t=1$, $v=5$ m s⁻¹. Find $v$ in terms of $t$, and the distance travelled from $t=1$ to $t=4$.
+ $v=8t^{\frac12}+c$
+ $5=8+c$, so $c=-3$
+ $v=8\sqrt t-3$
+ $\left[\frac{16}{3}t^{\frac32}-3t\right]_1^4$
+ $=\frac{112}{3}-9=28.3$ m
! $v$ is positive the whole time, so distance equals displacement.
> $\frac{4}{\sqrt t}=4t^{-\frac12}$
