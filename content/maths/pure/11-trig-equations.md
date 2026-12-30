---
id: trig-equations
title: Trig identities and equations
short: Trig equations
ref: 5.5, 5.7
level: Year 1
needs: gcse-trig, gcse-equations
blurb: Two identities, and a reliable way to find every solution in an interval.
---
## Two identities
>> On the unit circle, $\cos\theta$ is across, $\sin\theta$ is up, and the radius is 1. Pythagoras says across² + up² = 1. That's all the first identity is.
<< siden, pythag
$$\sin^2\theta+\cos^2\theta=1\qquad \tan\theta=\frac{\sin\theta}{\cos\theta}$$

$\sin^2\theta$ means $(\sin\theta)^2$. Use the first one to swap $\sin^2\theta$ for $1-\cos^2\theta$, or the other way round.

[[fig:derive pythag-identity]]

::: tip Proving an identity
Start with one side, usually the messier one, and work until it becomes the other. Don't move things across the equals sign, because that assumes what you're trying to prove.
:::

## Solving trig equations
>> Your calculator gives one answer. The wave passes through the same height many times, so there are others. Use the graph or the CAST diagram to find them all.
<< solve, graph
1. Rearrange to get $\sin$, $\cos$ or $\tan$ on its own.
2. Use the inverse function to get the first angle.
3. Find the second: $180^\circ-\theta$ for sin, $360^\circ-\theta$ for cos, $180^\circ+\theta$ for tan.
4. Add or subtract 360° (180° for tan) until you've covered the interval.

::: worked A multiple angle
Solve $\sin2x=0.5$ for $0\le x\le360^\circ$.

**Change the interval:** $0\le2x\le720^\circ$

$2x=30^\circ,\ 150^\circ,\ 390^\circ,\ 510^\circ$

$x=15^\circ,\ 75^\circ,\ 195^\circ,\ 255^\circ$
:::

::: mistake Dividing too early
Find **all** the values of $2x$ before you halve them.
:::

## Quadratic trig equations
>> If you see $\sin^2\theta$ and $\sin\theta$ together, call $\sin\theta$ something simple like $s$ and it's an ordinary quadratic. If there's a mix of sin and cos, use the identity to get rid of one of them.
<< quad, siden
::: worked Using the identity first
Solve $2\cos^2\theta+3\sin\theta=3$ for $0\le\theta\le180^\circ$.

$$2(1-\sin^2\theta)+3\sin\theta-3=0$$
$$2\sin^2\theta-3\sin\theta+1=0$$
$$(2\sin\theta-1)(\sin\theta-1)=0$$

$\sin\theta=\frac12$ gives 30° and 150°. $\sin\theta=1$ gives 90°.
:::

Reject any value of $\sin\theta$ or $\cos\theta$ outside $-1$ to $1$, and say why.

::: mistake Dividing by a trig function
Don't cancel $\cos\theta$ from both sides. Factorise, or you'll lose the solutions where $\cos\theta=0$.
:::

=== cards
$\sin^2\theta+\cos^2\theta$ :: 1
$\frac{\sin\theta}{\cos\theta}$ :: $\tan\theta$
Second solution of $\sin\theta=k$ :: $180^\circ-\theta$
Second solution of $\cos\theta=k$ :: $360^\circ-\theta$
Second solution of $\tan\theta=k$ :: $180^\circ+\theta$
How do you solve $\sin3x=k$ for $0\le x\le180^\circ$? :: Find every value of $3x$ from 0° to 540°, then divide by 3
Why reject $\cos\theta=1.4$? :: Cosine is never greater than 1
Which form do you want to solve $3\sin\theta=2\cos\theta$? :: $\tan\theta=\frac23$
How do you prove an identity? :: Start from one side and turn it into the other

=== questions
? How many solutions does $\cos x=0.3$ have for $0\le x\le720^\circ$?
* 4
- 2
- 1
- 8
! There are two in each full turn, and 720° is two turns.
> Sketch two full waves.

? Which is the same as $3-3\sin^2\theta$?
* $3\cos^2\theta$
- $3-\cos^2\theta$
- $3\cos\theta$
- $3\tan^2\theta$
! $3(1-\sin^2\theta)=3\cos^2\theta$
> Factorise out the 3.

? $\tan\theta=-1$ for $0\le\theta\le360^\circ$. What are the solutions?
* 135° and 315°
- 45° and 225°
- $-45^\circ$ and 135°
- 135° and 225°
! Tan is negative in the second and fourth quadrants, and its solutions are 180° apart.
> The calculator gives $-45^\circ$. Keep adding 180°.

#? [3] Solve $5\sin x=2$ for $90^\circ<x<180^\circ$. Give your answer in degrees, to 1 decimal place.
= 156.4 ° ;; 180-asin(.4)/deg
! $\sin^{-1}0.4=23.6^\circ$, and $180-23.6=156.4$
> Use $180^\circ-\theta$.

#? [3] Solve $3\sin\theta=4\cos\theta$ for $180^\circ<\theta<360^\circ$. Give your answer in degrees, to 1 decimal place.
= 233.1 ° ;; 180+atan(4/3)/deg
! $\tan\theta=\frac43$, so $\theta=53.1^\circ$ or $233.1^\circ$
> Divide by $\cos\theta$ to get tan.

#? [4] Find the largest solution of $\cos(2x)=-0.4$ for $0\le x\le180^\circ$. Give your answer in degrees, to 1 decimal place.
= 123.2 ° ;; (360-acos(-.4)/deg)/2
! $2x=113.6^\circ$ or $246.4^\circ$, so $x=56.8^\circ$ or $123.2^\circ$
> $2x$ goes from 0° to 360°.

#? [4] Find the smallest positive solution of $\tan(x-20^\circ)=1.5$, in degrees, to 1 decimal place.
= 76.3 ° ;; atan(1.5)/deg+20
! $x-20^\circ=56.3^\circ$, so $x=76.3^\circ$
> Treat $x-20^\circ$ as one angle.

@? [5] Solve $6\cos^2x+\cos x-2=0$ for $0\le x\le360^\circ$. Give your answers to 1 decimal place where needed.
+ Factorises: $(3\cos x+2)(2\cos x-1)=0$
+ $\cos x=-\frac23$ or $\cos x=\frac12$
+ $x=60^\circ$ and $300^\circ$
+ $x=131.8^\circ$
+ $x=228.2^\circ$
! Both values of $\cos x$ are possible, so there are four solutions.
> Let $c=\cos x$ and factorise.

@? [4] Prove that $\frac{1-\cos^2\theta}{\sin\theta\cos\theta}\equiv\tan\theta$.
+ Starts with the left-hand side
+ Replaces $1-\cos^2\theta$ with $\sin^2\theta$
+ Cancels to get $\frac{\sin\theta}{\cos\theta}$
+ States that this equals $\tan\theta$, so the identity is proved
! It's true whenever $\sin\theta\cos\theta\ne0$.
> Which identity contains $1-\cos^2\theta$?

@? [5] Show that $4\sin^2x=5-4\cos x$ can be written as $4\cos^2x-4\cos x+1=0$, and solve it for $0\le x\le360^\circ$.
+ Replaces $\sin^2x$ with $1-\cos^2x$
+ Rearranges to $4\cos^2x-4\cos x+1=0$
+ $(2\cos x-1)^2=0$
+ $\cos x=\frac12$
+ $x=60^\circ$ and $x=300^\circ$
! A repeated root still gives two angles.
> Get everything in terms of $\cos x$.
