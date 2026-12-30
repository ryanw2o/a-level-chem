---
id: radians
title: Radians and small angles
short: Radians
ref: 5.1–5.3
level: Year 2
needs: gcse-trig, gcse-geometry
blurb: A better unit for angles, sectors and segments, and approximations for small angles.
---
## What a radian is
>> Take the radius of a circle and bend it round the edge. The angle it covers is 1 radian. It's about 57°. The whole edge is $2\pi$ radii long, so a full turn is $2\pi$ radians.
<< radian
$$\pi\text{ radians}=180^\circ$$

To change degrees to radians, multiply by $\frac{\pi}{180}$. To go back, multiply by $\frac{180}{\pi}$.

| Degrees | 30° | 45° | 60° | 90° | 120° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|---|
| Radians | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\frac{2\pi}{3}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

Learn the exact values in radians too: $\sin\frac\pi6=\frac12$, $\cos\frac\pi6=\frac{\sqrt3}{2}$, $\tan\frac\pi4=1$.

::: mistake Calculator in the wrong mode
Calculus with trig **only** works in radians. If a question has no degree sign, use radians.
:::

## Arcs, sectors and segments
>> With radians the formulas are short. If the angle is 2 radians, the arc is 2 radii long. That's what radians mean.
<< radian, soh
$$\text{arc}=r\theta\qquad\text{sector area}=\tfrac12r^2\theta$$

[[fig:sector]]

[[fig:derive sector]]

A **segment** is the part between a chord and the arc:

$$\text{segment area}=\tfrac12r^2\theta-\tfrac12r^2\sin\theta$$

::: worked Perimeter of a sector
$r=6$ cm and $\theta=1.4$. The arc is $6\times1.4=8.4$ cm and there are two straight sides, so the perimeter is $8.4+12=20.4$ cm.
:::

## Small angle approximations
>> For a tiny angle, the arc on a unit circle is nearly a straight line going up. So the height, $\sin\theta$, is almost the same as the angle.
<< radian, siden
When $\theta$ is small and in radians:

$$\sin\theta\approx\theta\qquad\cos\theta\approx1-\frac{\theta^2}{2}\qquad\tan\theta\approx\theta$$

[[fig:derive small-angles]]

::: worked Approximating a fraction
$$\frac{1-\cos4\theta}{\theta\sin3\theta}\approx\frac{\frac{(4\theta)^2}{2}}{\theta(3\theta)}=\frac{8\theta^2}{3\theta^2}=\frac83$$
:::

Replace the **whole** angle: $\cos4\theta\approx1-\frac{(4\theta)^2}{2}=1-8\theta^2$.

=== cards
180° in radians :: $\pi$
60° in radians :: $\dfrac\pi3$
$\dfrac{3\pi}{4}$ in degrees :: 135°
Arc length :: $r\theta$
Area of a sector :: $\frac12r^2\theta$
Area of a segment :: $\frac12r^2(\theta-\sin\theta)$
$\sin\theta$ for small $\theta$ :: $\theta$
$\cos\theta$ for small $\theta$ :: $1-\dfrac{\theta^2}{2}$
$\tan\theta$ for small $\theta$ :: $\theta$
Definition of 1 radian :: The angle at the centre when the arc is as long as the radius
$\sin\frac\pi3$ :: $\dfrac{\sqrt3}{2}$

=== questions
? What is 150° in radians?
* $\frac{5\pi}{6}$
- $\frac{2\pi}{3}$
- $\frac{3\pi}{5}$
- $\frac{6\pi}{5}$
! $\frac{150}{180}=\frac56$
> Multiply by $\frac{\pi}{180}$.

? What is the approximate value of $\tan2\theta$ when $\theta$ is small?
* $2\theta$
- $\theta$
- $\theta^2$
- $2\theta^2$
! Replace the angle with itself.
> $\tan x\approx x$, with $x=2\theta$.

? What is $\cos\frac{2\pi}{3}$?
* $-\frac12$
- $\frac12$
- $-\frac{\sqrt3}{2}$
- $\frac{\sqrt3}{2}$
! It's 120°, and $\cos120^\circ=-\cos60^\circ$.
> Which quadrant is it in?

#? [2] A sector has radius 8 cm and angle 0.9 radians. Find its area.
= 28.8 cm² ;; .5*64*.9
! $\frac12\times64\times0.9=28.8$
> $\frac12r^2\theta$

#? [3] A sector has radius 5 cm and perimeter 17 cm. Find its angle in radians.
= 1.4 rad ;; 7/5
! $10+5\theta=17$
> The perimeter includes two radii.

#? [4] Find the area of the segment cut off by a chord that makes an angle of $\frac{2\pi}{3}$ at the centre of a circle of radius 6 cm. Give your answer to 3 significant figures.
= 22.1 cm² ;; 18*(2*PI/3-sin(2*PI/3))
! $\frac12(36)\left(\frac{2\pi}{3}-\frac{\sqrt3}{2}\right)=22.1$
> Sector minus triangle, in radians.

#? [3] When $\theta$ is small, $\frac{\sin5\theta\tan2\theta}{1-\cos2\theta}$ is approximately $k$. Find $k$.
= 5 ;; 5
! $\frac{5\theta\times2\theta}{\frac{4\theta^2}{2}}=\frac{10\theta^2}{2\theta^2}=5$
> $1-\cos2\theta\approx\frac{(2\theta)^2}{2}$

#? [3] Solve $2\sin x=\sqrt3$ for $\frac\pi2<x<\pi$. Give an exact answer.
= 2pi/3 ;; 2*PI/3
! $\sin^{-1}\frac{\sqrt3}{2}=\frac\pi3$, and $\pi-\frac\pi3=\frac{2\pi}{3}$
> Use $\pi-\theta$.

@? [4] Show that when $\theta$ is small, $4\cos\theta+3\sin\theta-4\approx3\theta-2\theta^2$, and use it to find an approximate positive solution of $4\cos\theta+3\sin\theta=4.1$.
+ $4\left(1-\frac{\theta^2}{2}\right)+3\theta-4=3\theta-2\theta^2$
+ $3\theta-2\theta^2=0.1$
+ $2\theta^2-3\theta+0.1=0$
+ $\theta=0.034$ (the other root, 1.47, isn't small)
! Reject a root that isn't a small angle.
> Replace both functions, then solve a quadratic.

@? [5] A sector has radius $r$ cm, angle $\theta$ radians and area 25 cm². Show that its perimeter is $P=2r+\frac{50}{r}$ and find the least value of $P$.
+ $\frac12r^2\theta=25$, so $\theta=\frac{50}{r^2}$
+ $P=2r+r\theta=2r+\frac{50}{r}$
+ $\frac{dP}{dr}=2-\frac{50}{r^2}=0$
+ $r=5$
+ $P=20$ cm
! The second derivative, $\frac{100}{r^3}$, is positive, so it's a minimum.
> Use the area to replace $\theta$.
