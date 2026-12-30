---
id: projectiles
title: Projectiles
short: Projectiles
ref: M7.5
level: Year 2
needs: gcse-trig, gcse-equations
blurb: Things that fly through the air, and the formulas you have to be able to derive.
---
## Two separate motions
>> Imagine two people watching a thrown ball. One sees it from above: it moves along at a steady speed. The other sees it from behind: it goes up, stops and comes down. Both are right. Do the two sums separately, and use the time to link them.
<< suvat, resolve
[[fig:projectile]]

| | Horizontal | Vertical (up positive) |
|---|---|---|
| Initial velocity | $U\cos\theta$ | $U\sin\theta$ |
| Acceleration | 0 | $-g$ |
| Equations | distance = speed × time | suvat |

The **time** is the same in both.

## Solving problems
>> Write two lists. Usually you find the time from the up-and-down list, then use it in the along list.
<< suvat, quad
- **Greatest height:** vertical velocity is 0.
- **Lands level with the start:** vertical displacement is 0.
- **Lands below the start:** vertical displacement is negative.
- **Speed at any time:** Pythagoras with both velocities. **Direction:** tan.

::: worked Thrown from a height
A ball is thrown at 15 m s⁻¹ at 40° above the horizontal, 2 m above the ground.

Vertical: $-2=15\sin40^\circ\,t-4.9t^2$, so $t=2.15$ s.

Horizontal: $15\cos40^\circ\times2.15=24.7$ m, so 25 m.
:::

::: mistake Mixing the two directions
Never put a horizontal number into a vertical equation. Keep two columns.
:::

## Deriving the formulas
>> You can be asked to get general formulas with letters instead of numbers. It's the same method: vertical first to get the time, then horizontal.
<< suvat, siden
For a launch at speed $U$ and angle $\theta$ that lands at the same level:

| Quantity | Formula |
|---|---|
| Time of flight | $\frac{2U\sin\theta}{g}$ |
| Greatest height | $\frac{U^2\sin^2\theta}{2g}$ |
| Range | $\frac{U^2\sin2\theta}{g}$ |

[[fig:derive proj-time]]

[[fig:derive proj-range]]

[[fig:derive proj-height]]

The range is greatest when $\sin2\theta=1$, so $\theta=45^\circ$. In an exam, derive these unless you're told that you can quote them.

## The equation of the path
>> The path is a parabola. To show it, get $t$ from the along equation and put it into the up equation. Then $t$ has gone and you have $y$ in terms of $x$.
<< rearrange, siden
$$y=x\tan\theta-\frac{gx^2}{2U^2\cos^2\theta}$$

[[fig:derive proj-path]]

Since $\frac{1}{\cos^2\theta}=\sec^2\theta=1+\tan^2\theta$, you can turn it into a quadratic in $\tan\theta$ to find the angle that hits a target.

=== cards
Horizontal acceleration of a projectile :: 0
Horizontal part of the initial velocity :: $U\cos\theta$
Vertical part of the initial velocity :: $U\sin\theta$
What links the two motions? :: Time
Vertical velocity at the greatest height :: 0
Time of flight on level ground :: $\dfrac{2U\sin\theta}{g}$
Range on level ground :: $\dfrac{U^2\sin2\theta}{g}$
Greatest height :: $\dfrac{U^2\sin^2\theta}{2g}$
Angle for the greatest range on level ground :: 45°
Speed of a projectile at any moment :: $\sqrt{v_x^2+v_y^2}$
How do you derive the equation of the path? :: Make $t$ the subject of the horizontal equation and substitute into the vertical one

=== questions
? A ball is thrown horizontally from a cliff at the same moment as another is dropped. Which lands first?
* They land together
- The dropped one
- The thrown one
- It depends on the masses
! Both start with a vertical velocity of 0 and have the same acceleration.
> Compare the vertical motions only.

? What is the velocity of a projectile at its greatest height?
* $U\cos\theta$ horizontally
- 0
- $U\sin\theta$ vertically
- $g$ downwards
! Only the vertical part is 0.
> Does the horizontal velocity ever change?

? On level ground, launching at 30° gives a range of 80 m. Which other angle gives the same range at the same speed?
* 60°
- 15°
- 45°
- 75°
! $\sin2(30^\circ)=\sin2(60^\circ)$
> $\sin60^\circ=\sin120^\circ$

#? [3] A ball is thrown horizontally at 12 m s⁻¹ from a height of 19.6 m. How far does it travel horizontally before landing?
= 24 m ;; 12*2
! $19.6=4.9t^2$ gives $t=2$
> Find the time from the vertical motion.

#? [3] A ball is kicked from level ground at 18 m s⁻¹ at 35° to the horizontal. Find its time in the air, to 2 significant figures.
= 2.1 s ;; 2*18*sin(35*deg)/9.8
! $0=18\sin35^\circ\,t-4.9t^2$
> The vertical displacement is 0 when it lands.

#? [4] A stone is thrown at 14 m s⁻¹ at 50° above the horizontal. Find its speed after 0.5 s, to 2 significant figures.
= 11 m s⁻¹ ;; hyp(14*cos(50*deg),14*sin(50*deg)-4.9)
! Horizontal: $9.00$. Vertical: $10.72-4.9=5.82$
! $\sqrt{9.00^2+5.82^2}=10.7$
> Find both parts of the velocity.

#? [4] A golf ball is hit from level ground towards a 5 m tree that is 60 m away. The horizontal part of its initial velocity is 32 m s⁻¹ and the vertical part is 24 m s⁻¹. Find its height above the *top* of the tree, to 2 significant figures.
= 23 m ;; 24*60/32-4.9*(60/32)**2-5
! $t=\frac{60}{32}=1.875$ s
! $24(1.875)-4.9(1.875)^2=27.8$, and $27.8-5=22.8$
> Find when it reaches the tree.

@? [5] A particle is projected from level ground at speed $U$ and angle $\theta$. Show that its range is $\frac{U^2\sin2\theta}{g}$.
+ Vertical: $0=U\sin\theta\,t-\frac12gt^2$
+ $t=\frac{2U\sin\theta}{g}$
+ Horizontal: $R=U\cos\theta\times\frac{2U\sin\theta}{g}$
+ $=\frac{2U^2\sin\theta\cos\theta}{g}$
+ $=\frac{U^2\sin2\theta}{g}$, using $\sin2\theta=2\sin\theta\cos\theta$
! Reject $t=0$, because that's the start.
> Find the time of flight first.

@? [7] A basketball is thrown from 2 m above the floor at 9 m s⁻¹ at an angle $\alpha$ above the horizontal. It goes into a hoop 3 m high and 4 m away. Show that $0.968\tan^2\alpha-4\tan\alpha+1.968=0$, and find the two possible angles.
+ $4=9\cos\alpha\,t$
+ $1=9\sin\alpha\,t-4.9t^2$
+ $1=4\tan\alpha-\frac{4.9\times16}{81\cos^2\alpha}$
+ Uses $\frac{1}{\cos^2\alpha}=1+\tan^2\alpha$
+ $0.968\tan^2\alpha-4\tan\alpha+1.968=0$
+ $\tan\alpha=0.571$ or $3.56$
+ $\alpha=30^\circ$ or $74^\circ$
! A flat throw and a lob both go in.
> The hoop is 1 m above the point where it's thrown.
