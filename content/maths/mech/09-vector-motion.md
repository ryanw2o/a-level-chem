---
id: vector-motion
title: Motion with vectors
short: Motion with vectors
ref: M7.3, M7.4
level: Year 2
needs: gcse-geometry, gcse-equations
blurb: Position, velocity and acceleration in two dimensions, using i and j.
---
## suvat with vectors
>> It's the same equations as before, but each quantity has two parts. You can do the across part and the up part side by side.
<< suvat, vector
$$\mathbf v=\mathbf u+\mathbf at\qquad\mathbf s=\mathbf ut+\tfrac12\mathbf at^2$$

If an object starts at $\mathbf r_0$, its position is $\mathbf r=\mathbf r_0+\mathbf ut+\frac12\mathbf at^2$. At constant velocity, $\mathbf r=\mathbf r_0+\mathbf vt$.

::: worked Constant acceleration
$\mathbf u=2\mathbf i-\mathbf j$, $\mathbf a=\mathbf i+3\mathbf j$. Find the speed when $t=2$.

$\mathbf v=(2+2)\mathbf i+(-1+6)\mathbf j=4\mathbf i+5\mathbf j$

Speed $=\sqrt{41}=6.4$ m s⁻¹
:::

::: mistake Leaving out the starting point
$\mathbf s$ is how far it has moved, not where it is. Add $\mathbf r_0$ to get the position.
:::

## Calculus with vectors
>> When the acceleration changes with time, differentiate or integrate each part separately. When you integrate, you get a constant for across and another one for up.
<< deriv, integ, plusc, vector
$$\mathbf v=\frac{d\mathbf r}{dt}\qquad\mathbf a=\frac{d\mathbf v}{dt}\qquad\mathbf r=\int\mathbf v\,dt$$

A dot means "differentiate with respect to time": $\mathbf v=\dot{\mathbf r}$ and $\mathbf a=\ddot{\mathbf r}$.

::: worked Integrating
$\mathbf a=6t\mathbf i-4\mathbf j$, and $\mathbf v=3\mathbf i+\mathbf j$ when $t=0$.

$\mathbf v=3t^2\mathbf i-4t\mathbf j+\mathbf c$, and $\mathbf c=3\mathbf i+\mathbf j$

$\mathbf v=(3t^2+3)\mathbf i+(1-4t)\mathbf j$
:::

## Direction and special moments
>> "Moving north" means there's no across part to the velocity. "Moving parallel to i + j" means the two parts are equal. Turn each phrase into an equation.
<< vector, solve
If $\mathbf i$ is east and $\mathbf j$ is north, for $\mathbf v=p\mathbf i+q\mathbf j$:

| Phrase | Means |
|---|---|
| Moving due north | $p=0$ and $q>0$ |
| Moving due east | $q=0$ and $p>0$ |
| Moving parallel to $2\mathbf i+3\mathbf j$ | $\frac pq=\frac23$ |
| At rest | $p=0$ **and** $q=0$ at the same time |
| Due north of $O$ | the $\mathbf i$ part of the **position** is 0 |

For a **bearing**, sketch the vector and measure clockwise from north.

=== cards
$\mathbf v$ from $\mathbf r$ :: Differentiate each part with respect to $t$
$\mathbf r$ from $\mathbf v$ :: Integrate each part and add a constant vector
Position with constant velocity :: $\mathbf r=\mathbf r_0+\mathbf vt$
Speed from $\mathbf v=p\mathbf i+q\mathbf j$ :: $\sqrt{p^2+q^2}$
What does "moving due east" mean? :: The $\mathbf j$ part of the velocity is 0 and the $\mathbf i$ part is positive
What does $\ddot{\mathbf r}$ mean? :: Acceleration, the second derivative of position
When do two objects collide? :: When they have the same position vector at the same time
What does a vector constant of integration look like? :: $\mathbf c=c_1\mathbf i+c_2\mathbf j$

=== questions
? $\mathbf r=t^3\mathbf i+4t\mathbf j$. What is the velocity when $t=1$?
* $3\mathbf i+4\mathbf j$
- $\mathbf i+4\mathbf j$
- $6\mathbf i$
- $3\mathbf i+4t\mathbf j$
! $\mathbf v=3t^2\mathbf i+4\mathbf j$
> Differentiate each part.

? $\mathbf v=(t^2-4)\mathbf i+3t\mathbf j$ for $t\ge0$. When is the particle moving parallel to $\mathbf j$?
* $t=2$
- $t=0$
- $t=4$
- $t=3$
! The $\mathbf i$ part is 0 when $t^2=4$.
> Which part has to be 0?

? A particle starts at $3\mathbf i+\mathbf j$ and moves with constant velocity $2\mathbf i-\mathbf j$. Where is it after 4 s?
* $11\mathbf i-3\mathbf j$
- $8\mathbf i-4\mathbf j$
- $14\mathbf i$
- $5\mathbf i$
! $(3+8)\mathbf i+(1-4)\mathbf j$
> Don't forget where it started.

#? [3] $\mathbf u=3\mathbf i+4\mathbf j$ and $\mathbf a=\mathbf i-2\mathbf j$. Find the speed when $t=5$.
= 10 m s⁻¹ ;; hyp(8,-6)
! $\mathbf v=8\mathbf i-6\mathbf j$
> Find $\mathbf v$, then its magnitude.

#? [4] $\mathbf r=(t^2-3t)\mathbf i+2t^2\mathbf j$. Find the magnitude of the acceleration, to 3 significant figures.
= 4.47 m s⁻² ;; hyp(2,4)
! $\mathbf v=(2t-3)\mathbf i+4t\mathbf j$ and $\mathbf a=2\mathbf i+4\mathbf j$
> Differentiate twice.

#? [4] $\mathbf v=(3t^2-1)\mathbf i+2t\mathbf j$ and the particle starts at $O$. Find its distance from $O$ when $t=2$, to 3 significant figures.
= 7.21 m ;; hyp(6,4)
! $\mathbf r=(t^3-t)\mathbf i+t^2\mathbf j=6\mathbf i+4\mathbf j$
> Integrate each part.

#? [3] A boat has velocity $(-5\mathbf i+12\mathbf j)$ km h⁻¹, with $\mathbf i$ east and $\mathbf j$ north. Find the bearing it's travelling on, to the nearest degree.
= 337 ° ;; 360-atan(5/12)/deg
! $\tan^{-1}\frac{5}{12}=22.6^\circ$ west of north, and $360-22.6=337.4$
> Sketch it: left and up.

@? [6] A particle of mass 0.5 kg moves so that $\mathbf r=(2t^3-t^2)\mathbf i+(4t-t^3)\mathbf j$. Find the force acting on it when $t=1$, and its size.
+ $\mathbf v=(6t^2-2t)\mathbf i+(4-3t^2)\mathbf j$
+ $\mathbf a=(12t-2)\mathbf i-6t\mathbf j$
+ At $t=1$: $\mathbf a=10\mathbf i-6\mathbf j$
+ $\mathbf F=0.5\mathbf a$
+ $=5\mathbf i-3\mathbf j$
+ $\lvert\mathbf F\rvert=\sqrt{34}=5.83$ N
! $\mathbf F=m\mathbf a$ works with vectors too.
> Differentiate twice, then multiply by the mass.

@? [6] Ship $A$ is at $(2\mathbf i+10\mathbf j)$ km and moves at $(6\mathbf i-2\mathbf j)$ km h⁻¹. Ship $B$ is at $(14\mathbf i+2\mathbf j)$ km and moves at $(2\mathbf i+k\mathbf j)$ km h⁻¹. Both positions are at noon. Given that they would collide, find $k$ and the time of the collision.
+ $\mathbf r_A=(2+6t)\mathbf i+(10-2t)\mathbf j$
+ $\mathbf r_B=(14+2t)\mathbf i+(2+kt)\mathbf j$
+ $2+6t=14+2t$
+ $t=3$
+ $10-6=2+3k$, so $k=\frac23$
+ They'd collide at 3 pm
! Both parts must match at the same time.
> Set the $\mathbf i$ parts equal first.
