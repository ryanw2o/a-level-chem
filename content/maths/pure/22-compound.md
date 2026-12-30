---
id: compound-angles
title: Compound and double angles
short: Compound angles
ref: 5.6, 5.7, 5.8
level: Year 2
needs: gcse-trig, gcse-algebra
blurb: Formulas for sin(A + B), double angles, and turning a cos + b sin into one wave.
---
## Compound angle formulas
>> $\sin(A+B)$ isn't $\sin A+\sin B$. Try it with 30° and 60°: $\sin90^\circ=1$ but $\frac12+\frac{\sqrt3}{2}$ is more than 1. The real formula mixes sin and cos.
<< soh, siden
$$\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$$
$$\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$$
$$\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}$$

These are in the booklet. The upside-down $\mp$ means that $\cos(A+B)$ has a **minus**.

[[fig:derive compound]]

::: worked An exact value
$$\sin75^\circ=\sin(45^\circ+30^\circ)=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}$$
:::

## Double angle formulas
>> A double angle is $A+A$. Put $B=A$ in the compound formulas and tidy up. You can rebuild these in seconds if you forget them.
<< siden
$$\sin2A=2\sin A\cos A$$
$$\cos2A=\cos^2A-\sin^2A=2\cos^2A-1=1-2\sin^2A$$
$$\tan2A=\frac{2\tan A}{1-\tan^2A}$$

[[fig:derive double]]

These **aren't** in the booklet. Choose the version of $\cos2A$ that matches what's already in the question.

::: worked Solving with a double angle
Solve $\cos2x=\sin x$ for $0\le x\le2\pi$.

$1-2\sin^2x=\sin x$, so $(2\sin x-1)(\sin x+1)=0$

$x=\frac\pi6,\ \frac{5\pi}{6},\ \frac{3\pi}{2}$
:::

::: tip Half angles
The formula works for any doubling: $\sin x=2\sin\frac x2\cos\frac x2$, and $\cos4x=2\cos^22x-1$.
:::

## The form R cos(θ − α)
>> Add a sin wave and a cos wave with the same period and you get one single wave, taller and shifted along. $R$ is how tall and $\alpha$ is how far it's shifted. Both come from a right-angled triangle with sides $a$ and $b$.
<< pythag, soh, siden
$$a\cos\theta+b\sin\theta=R\cos(\theta-\alpha)$$
$$R=\sqrt{a^2+b^2}\qquad\tan\alpha=\frac ba$$

[[fig:r-form]] The triangle gives both $R$ and $\alpha$.

[[fig:derive r-form]]

::: worked Greatest value and where it happens
$3\cos\theta+4\sin\theta=5\cos(\theta-0.927)$

The greatest value is 5. It happens when $\theta-0.927=0$, so $\theta=0.927$.
:::

Use it to find maximum and minimum values, or to solve $a\cos\theta+b\sin\theta=c$.

=== cards
$\sin(A+B)$ :: $\sin A\cos B+\cos A\sin B$
$\cos(A+B)$ :: $\cos A\cos B-\sin A\sin B$
$\cos(A-B)$ :: $\cos A\cos B+\sin A\sin B$
$\tan(A+B)$ :: $\dfrac{\tan A+\tan B}{1-\tan A\tan B}$
$\sin2A$ :: $2\sin A\cos A$
$\cos2A$ using only cos :: $2\cos^2A-1$
$\cos2A$ using only sin :: $1-2\sin^2A$
$\tan2A$ :: $\dfrac{2\tan A}{1-\tan^2A}$
$R$ for $a\cos\theta+b\sin\theta$ :: $\sqrt{a^2+b^2}$
Greatest value of $R\cos(\theta-\alpha)$ :: $R$
$\sin^2x$ in terms of $\cos2x$ :: $\frac12(1-\cos2x)$
$\cos^2x$ in terms of $\cos2x$ :: $\frac12(1+\cos2x)$

=== questions
? What is $\cos40^\circ\cos10^\circ+\sin40^\circ\sin10^\circ$?
* $\cos30^\circ$
- $\cos50^\circ$
- $\sin50^\circ$
- $\sin30^\circ$
! It matches $\cos(A-B)$.
> Which formula has cos cos plus sin sin?

? $\sin A=\frac35$ and $A$ is acute. What is $\sin2A$?
* $\frac{24}{25}$
- $\frac65$
- $\frac{12}{25}$
- $\frac{7}{25}$
! $2\times\frac35\times\frac45$
> Find $\cos A$ first.

? What is the least value of $5\sin\theta-12\cos\theta$?
* $-13$
- $-17$
- $-7$
- $-12$
! It's $13\sin(\theta-\alpha)$, which goes from $-13$ to 13.
> Find $R$.

? Which form of $\cos2x$ is most useful for solving $\cos2x+3\cos x+2=0$?
* $2\cos^2x-1$
- $1-2\sin^2x$
- $\cos^2x-\sin^2x$
- $1-\sin2x$
! It makes a quadratic in $\cos x$.
> You want only cosines.

#? [3] $\tan A=2$ and $\tan B=\frac13$. Find the exact value of $\tan(A+B)$.
= 7 ;; (2+1/3)/(1-2/3)
! $\frac{\frac73}{1-\frac23}=7$
> Use the compound formula for tan.

#? [3] $\cos2\theta=\frac18$ and $\theta$ is acute. Find the exact value of $\cos\theta$.
= 3/4 ;; sqrt((1+1/8)/2)
! $2\cos^2\theta-1=\frac18$, so $\cos^2\theta=\frac{9}{16}$
> Use $2\cos^2\theta-1$.

#? [3] $8\cos\theta+15\sin\theta=R\cos(\theta-\alpha)$ with $R>0$ and $0<\alpha<\frac\pi2$. Find $\alpha$ to 3 significant figures.
= 1.08 ;; atan(15/8)
! $\tan\alpha=\frac{15}{8}$
> $\tan\alpha=\frac ba$, in radians.

#? [5] Find the smallest positive solution of $3\cos\theta+4\sin\theta=2$, in radians to 3 significant figures.
= 2.09 ;; atan(4/3)+acos(.4)
! $5\cos(\theta-0.927)=2$, so $\theta-0.927=\pm1.159$
! $\theta=2.09$ or $-0.232$. The negative one plus $2\pi$ is 6.05.
> Write the left side as $5\cos(\theta-\alpha)$.

@? [4] Prove that $\frac{\sin2\theta}{1+\cos2\theta}\equiv\tan\theta$.
+ $\sin2\theta=2\sin\theta\cos\theta$
+ $1+\cos2\theta=2\cos^2\theta$
+ $\frac{2\sin\theta\cos\theta}{2\cos^2\theta}=\frac{\sin\theta}{\cos\theta}$
+ $=\tan\theta$
! Choose the version of $\cos2\theta$ that cancels the 1.
> Which $\cos2\theta$ gets rid of the 1?

@? [5] Show that $\sin3x=3\sin x-4\sin^3x$.
+ $\sin3x=\sin(2x+x)=\sin2x\cos x+\cos2x\sin x$
+ $=2\sin x\cos^2x+(1-2\sin^2x)\sin x$
+ Replaces $\cos^2x$ with $1-\sin^2x$
+ $=2\sin x-2\sin^3x+\sin x-2\sin^3x$
+ $=3\sin x-4\sin^3x$
! The answer only contains sin, so turn every cos into sin.
> Write $3x$ as $2x+x$.

@? [7] The height of a point on a fairground ride is $H=12-6\cos t+2.5\sin t$ metres, where $t$ is in seconds and radians. Write $6\cos t-2.5\sin t$ as $R\cos(t+\alpha)$, and find the greatest height and the first time it's reached.
+ $R=\sqrt{36+6.25}=6.5$
+ $\tan\alpha=\frac{2.5}{6}$
+ $\alpha=0.395$
+ $H=12-6.5\cos(t+0.395)$
+ Greatest height 18.5 m
+ When $\cos(t+0.395)=-1$, so $t+0.395=\pi$
+ $t=2.75$ seconds
! $H$ is greatest when the cosine is as small as possible.
> The cosine is being subtracted.
