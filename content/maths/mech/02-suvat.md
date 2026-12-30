---
id: constant-acceleration
title: Constant acceleration
short: Constant acceleration
ref: M7.1–M7.3
level: Year 1
needs: gcse-equations, gcse-graphs
blurb: Motion graphs, the suvat equations and falling under gravity.
---
## Motion graphs
>> On a velocity–time graph, how steep it is tells you the acceleration, and the area underneath tells you how far it went. On a displacement–time graph, the steepness is the velocity.
<< dispvel, accel, gradient
| Graph | Gradient | Area under it |
|---|---|---|
| Displacement–time | Velocity | (nothing useful) |
| Velocity–time | Acceleration | Displacement |

[[fig:plot 0 20 0 14 | a 0 4 3x | a 4 14 12 | a 14 18 12-3(x-14) | l 0,0 4,12 14,12 18,0 | ax t / s ; v / m s⁻¹ | t 9 6 area = displacement | alt Velocity–time graph that rises from 0 to 12 metres per second in 4 seconds, stays level until 14 seconds, then falls to 0 at 18 seconds]] The area is a trapezium: $\frac12(18+10)\times12=168$ m.

**Displacement** and **velocity** have a direction. **Distance** and **speed** don't. If an object turns round, the part of the graph below the axis counts as negative displacement.

## The suvat equations
>> Five letters describe the motion: how far, start speed, end speed, acceleration, time. If you know any three, you can find the other two. Write the list, fill in what you know, and pick the equation without the letter you don't need.
<< suvat, rearrange
$$v=u+at\qquad s=ut+\tfrac12at^2\qquad s=vt-\tfrac12at^2$$
$$v^2=u^2+2as\qquad s=\tfrac12(u+v)t$$

They only work when the acceleration is **constant**. You need to know where they come from.

[[fig:derive suvat]]

::: worked Braking
A car slows from 25 m s⁻¹ to rest in 50 m. Find its deceleration.

$s=50,\ u=25,\ v=0,\ a=?$ The missing letter is $t$, so use $v^2=u^2+2as$.

$0=625+100a$, so $a=-6.25$ and the deceleration is 6.25 m s⁻².
:::

::: mistake Signs
Pick a positive direction and write it down. Slowing down means a negative $a$. A "deceleration of 3" is $a=-3$.
:::

## Falling under gravity
>> Everything in the air speeds up downwards at 9.8 every second, whichever way it's moving. At the very top, it stops for an instant, so the velocity is 0 there.
<< suvat, weight
If up is positive, $a=-9.8$ for the **whole** flight, going up and coming down.

- At the greatest height, $v=0$.
- When it gets back to where it started, $s=0$.
- If it lands 10 m below where it started, $s=-10$.

::: worked Off a cliff
A stone is thrown up at 14 m s⁻¹ from a cliff 30 m above the sea. How long until it hits the water?

$s=-30,\ u=14,\ a=-9.8$

$-30=14t-4.9t^2$, so $4.9t^2-14t-30=0$

$t=4.3$ s (the other root is negative)
:::

## Two objects or two stages
>> Give each object its own list of letters. They're linked by something they share, such as being at the same place at the same time.
<< suvat, simul
- **Two stages:** the final velocity of the first is the initial velocity of the second.
- **Two objects:** write $s$ for each one in terms of $t$. If one starts 2 seconds later, its time is $t-2$.

=== cards
Gradient of a velocity–time graph :: Acceleration
Area under a velocity–time graph :: Displacement
Gradient of a displacement–time graph :: Velocity
suvat equation without $s$ :: $v=u+at$
suvat equation without $v$ :: $s=ut+\frac12at^2$
suvat equation without $u$ :: $s=vt-\frac12at^2$
suvat equation without $t$ :: $v^2=u^2+2as$
suvat equation without $a$ :: $s=\frac12(u+v)t$
When can you use suvat? :: When the acceleration is constant
Velocity at the greatest height :: 0
Acceleration at the greatest height, with up as positive :: $-9.8$ m s⁻²
$s$ when a ball returns to the point it was thrown from :: 0

=== questions
? A ball is thrown straight up. What is its acceleration at the highest point?
* 9.8 m s⁻² downwards
- 0
- 9.8 m s⁻² upwards
- It changes direction there
! Only the velocity is 0. Gravity never switches off.
> Does gravity stop at the top?

? You know $u$, $v$ and $t$ and want $s$. Which equation do you use?
* $s=\frac12(u+v)t$
- $v^2=u^2+2as$
- $s=ut+\frac12at^2$
- $v=u+at$
! It's the one without $a$.
> Which letter isn't mentioned?

? A velocity–time graph is below the axis from $t=3$ to $t=5$. What does this mean?
* The object is moving backwards
- The object is slowing down
- The object is below the ground
- The object has stopped
! Negative velocity means the opposite direction.
> What does the sign of a velocity tell you?

#? [3] A train accelerates uniformly from 8 m s⁻¹ to 20 m s⁻¹ over 168 m. Find its acceleration.
= 1 m s⁻² ;; (400-64)/336
! $400=64+2a(168)$
> There's no $t$.

#? [3] A cyclist starts from rest and accelerates at 0.6 m s⁻² for 10 s. How far does the cyclist go?
= 30 m ;; .5*.6*100
! $s=\frac12\times0.6\times10^2$
> From rest means $u=0$.

#? [3] A ball is thrown straight up at 21 m s⁻¹. Find the greatest height above the point of projection.
= 22.5 m ;; 441/19.6
! $0=21^2-19.6s$
> $v=0$ at the top.

#? [4] A stone is dropped from a bridge and hits the water 2.4 s later. Find the speed at which it hits the water, to 2 significant figures.
= 24 m s⁻¹ ;; 9.8*2.4
! $v=9.8\times2.4=23.52$
> Dropped means $u=0$.

#? [5] A ball is thrown up at 17.5 m s⁻¹ from the ground. For how long is it more than 10 m above the ground? Give your answer to 2 significant figures.
= 2.1 s ;; 2*sqrt(17.5**2-4*4.9*10)/9.8
! $10=17.5t-4.9t^2$ gives $t=0.71$ and $t=2.86$
! $2.857-0.714=2.14$
> Find both times when $s=10$.

@? [4] Derive $v^2=u^2+2as$ from $v=u+at$ and $s=\frac12(u+v)t$.
+ $t=\frac{v-u}{a}$
+ $s=\frac12(u+v)\times\frac{v-u}{a}$
+ $2as=(v+u)(v-u)$
+ $2as=v^2-u^2$, so $v^2=u^2+2as$
! Difference of two squares.
> The answer has no $t$, so get rid of it.

@? [6] A car passes a point at a steady 18 m s⁻¹. A police car starts from rest at the same point 2 s later and accelerates at 3 m s⁻². Find how long after setting off the police car catches the car, and how far it has gone.
+ Police car: $s=\frac12(3)t^2=1.5t^2$
+ Car: $s=18(t+2)$
+ $1.5t^2=18t+36$
+ $t^2-12t-24=0$
+ $t=13.7$ s
+ $s=1.5\times13.746^2=283$ m
! Measure $t$ from when the police car starts.
> They've gone the same distance when it catches up.

@? [5] A lift goes from rest to 3 m s⁻¹ in 2 s, travels at that speed for $T$ s, then stops in 4 s. It rises 45 m altogether. Sketch the velocity–time graph and find $T$.
+ A trapezium starting and ending at $v=0$
+ With 3 marked on the $v$-axis and the times shown
+ Area $=\frac12\big(T+(T+6)\big)\times3$
+ $\frac32(2T+6)=45$
+ $T=12$
! The area is the total displacement.
> Find the area of a trapezium.
