---
id: trig-identities
title: Sec, cosec, cot and inverse trig
short: Sec, cosec and cot
ref: 5.4, 5.5
level: Year 2
needs: gcse-trig, gcse-graphs
blurb: Three reciprocal functions, two more identities, and arcsin, arccos and arctan.
---
## Reciprocal functions
>> These are just "1 over" the ones you know. To match them up, look at the third letter: se**c** is 1 over **c**os, co**s**ec is 1 over **s**in, co**t** is 1 over **t**an.
<< fraction, soh
$$\sec\theta=\frac{1}{\cos\theta}\qquad\operatorname{cosec}\theta=\frac{1}{\sin\theta}\qquad\cot\theta=\frac{1}{\tan\theta}=\frac{\cos\theta}{\sin\theta}$$

[[fig:plot -1.6 6.4 -5 5 | v -1.5708 | v 1.5708 | v 4.7124 | d cos(x) | f sec(x) | ax θ ; y | t 0.95 3.8 sec θ | t 2.6 -0.3 cos θ | alt The graph of sec θ has U shapes touching the cosine curve at its highest and lowest points, with vertical asymptotes where cos θ is 0]] $\sec\theta$ has asymptotes where $\cos\theta=0$. Its values are never between $-1$ and 1.

::: mistake sec isn't cos⁻¹
$\cos^{-1}x$ is the inverse function, which gives an angle. $\sec x$ is $\frac{1}{\cos x}$.
:::

## Two more identities
>> Take $\sin^2\theta+\cos^2\theta=1$ and divide everything by $\cos^2\theta$ for one of them, or by $\sin^2\theta$ for the other. You never need to memorise more than the first one.
<< siden, fraction
$$1+\tan^2\theta=\sec^2\theta\qquad1+\cot^2\theta=\operatorname{cosec}^2\theta$$

[[fig:derive sec-tan]]

::: worked Solving with them
Solve $2\sec^2x-\tan x=3$ for $0\le x\le\pi$.

$$2(1+\tan^2x)-\tan x-3=0\quad\Rightarrow\quad2\tan^2x-\tan x-1=0$$
$$(2\tan x+1)(\tan x-1)=0$$

$\tan x=1$ gives $x=\frac\pi4$. $\tan x=-\frac12$ gives $x=\pi-0.464=2.68$.
:::

## Inverse trig functions
>> $\arcsin0.5$ asks "which angle has a sine of 0.5?". Lots of angles do, so everyone agrees to give the one nearest to 0.
<< inverse, radian, graph
| Function | Domain | Range |
|---|---|---|
| $\arcsin x$ | $-1\le x\le1$ | $-\frac\pi2$ to $\frac\pi2$ |
| $\arccos x$ | $-1\le x\le1$ | $0$ to $\pi$ |
| $\arctan x$ | all real $x$ | $-\frac\pi2$ to $\frac\pi2$, not including the ends |

Sine, cosine and tangent aren't one-to-one, so their domains are cut down before you take the inverse. Each inverse graph is a reflection in $y=x$.

::: worked Exact values
Find $\cos(\arcsin\frac35)$.

Let $\theta=\arcsin\frac35$, so $\sin\theta=\frac35$. A 3, 4, 5 triangle gives $\cos\theta=\frac45$.
:::

=== cards
$\sec\theta$ :: $\dfrac{1}{\cos\theta}$
$\operatorname{cosec}\theta$ :: $\dfrac{1}{\sin\theta}$
$\cot\theta$ :: $\dfrac{\cos\theta}{\sin\theta}$
$1+\tan^2\theta$ :: $\sec^2\theta$
$1+\cot^2\theta$ :: $\operatorname{cosec}^2\theta$
How do you get $1+\tan^2\theta=\sec^2\theta$? :: Divide $\sin^2\theta+\cos^2\theta=1$ by $\cos^2\theta$
Range of $\arcsin x$ :: $-\dfrac\pi2$ to $\dfrac\pi2$
Range of $\arccos x$ :: $0$ to $\pi$
Domain of $\arccos x$ :: $-1\le x\le1$
Range of $\sec\theta$ :: $\sec\theta\le-1$ or $\sec\theta\ge1$
Where are the asymptotes of $\operatorname{cosec}\theta$? :: Where $\sin\theta=0$: $0,\pm\pi,\pm2\pi,\dots$

=== questions
? What is $\sec\frac\pi3$?
* 2
- $\frac12$
- $\frac{2}{\sqrt3}$
- $\sqrt3$
! $\cos\frac\pi3=\frac12$
> It's 1 over cos.

? Which equation has no solutions?
* $\operatorname{cosec}x=0.5$
- $\sec x=-3$
- $\cot x=0$
- $\operatorname{cosec}x=-1$
! It would need $\sin x=2$.
> Turn each one into sin, cos or tan.

? What is $\arccos(-1)$?
* $\pi$
- 0
- $-\pi$
- $\frac\pi2$
! $\cos\pi=-1$ and $\pi$ is in the range 0 to $\pi$.
> Which angle from 0 to $\pi$ has a cosine of $-1$?

? Which is equal to $\frac{\cot\theta}{\operatorname{cosec}\theta}$?
* $\cos\theta$
- $\sin\theta$
- $\tan\theta$
- $\sec\theta$
! $\frac{\cos\theta}{\sin\theta}\times\sin\theta$
> Write both in terms of sin and cos.

#? [3] Solve $\sec x=2.5$ for $0<x<\pi$. Give your answer in radians to 3 significant figures.
= 1.16 ;; acos(.4)
! $\cos x=0.4$
> Turn it into cos.

#? [3] $\theta$ is acute and $\tan\theta=\frac34$. Find the exact value of $\sec\theta$.
= 5/4 ;; 5/4
! $\sec^2\theta=1+\frac{9}{16}=\frac{25}{16}$
> Use $1+\tan^2\theta=\sec^2\theta$.

#? [3] Find the exact value of $\tan(\arccos\frac{5}{13})$.
= 12/5 ;; tan(acos(5/13))
! A 5, 12, 13 triangle has opposite 12 and adjacent 5.
> Draw the triangle.

#? [5] Find the smallest positive solution of $\operatorname{cosec}^2x+\cot x=3$, in radians to 3 significant figures.
= 0.785 ;; atan(1)
! $1+\cot^2x+\cot x-3=0$, so $(\cot x+2)(\cot x-1)=0$
! $\tan x=1$ gives $\frac\pi4=0.785$, and $\tan x=-\frac12$ gives 2.68.
> Replace $\operatorname{cosec}^2x$.

@? [4] Prove that $\sec^2\theta+\operatorname{cosec}^2\theta\equiv\sec^2\theta\operatorname{cosec}^2\theta$.
+ LHS $=\frac{1}{\cos^2\theta}+\frac{1}{\sin^2\theta}$
+ $=\frac{\sin^2\theta+\cos^2\theta}{\sin^2\theta\cos^2\theta}$
+ $=\frac{1}{\sin^2\theta\cos^2\theta}$
+ $=\sec^2\theta\operatorname{cosec}^2\theta$
! Changing to sin and cos is a safe first step.
> Use a common denominator.

@? [5] Solve $3\tan^2\theta=7\sec\theta-5$ for $0\le\theta\le2\pi$. Give answers to 3 significant figures.
+ $3(\sec^2\theta-1)=7\sec\theta-5$
+ $3\sec^2\theta-7\sec\theta+2=0$
+ $(3\sec\theta-1)(\sec\theta-2)=0$
+ $\sec\theta=\frac13$ is impossible, because $\cos\theta$ can't be 3
+ $\cos\theta=\frac12$, so $\theta=1.05$ and $5.24$
! Say why you reject a value.
> Get everything in terms of sec.
