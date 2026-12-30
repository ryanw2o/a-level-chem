---
id: trig-ratios
title: Trigonometric ratios and graphs
short: Trig ratios and graphs
ref: 5.1, 5.3
level: Year 1
needs: gcse-trig
blurb: The sine and cosine rules, the unit circle, and the graphs of sin, cos and tan.
---
## Sine and cosine rules
>> Look at what you've been given. A side and the angle facing it: sine rule. Three sides, or two sides and the angle between them: cosine rule.
<< soh, rearrange
[[fig:triangle]] Side $a$ is opposite angle $A$.

$$\frac{a}{\sin A}=\frac{b}{\sin B}\qquad a^2=b^2+c^2-2bc\cos A\qquad \text{Area}=\tfrac12ab\sin C$$

[[fig:derive cosine-rule]]

::: mistake The ambiguous case
$\sin B=0.6$ gives $B=36.9^\circ$, but $180^\circ-36.9^\circ=143.1^\circ$ also works. Check if both fit in the triangle. If a question says "the angle is obtuse", it wants the second one.
:::

## The unit circle
>> Walk round a circle of radius 1. Your distance across from the middle is $\cos\theta$ and your height is $\sin\theta$. That gives a meaning to angles bigger than 90°.
<< soh, exact
[[fig:unit-circle]] For any angle $\theta$, the point on the circle is $(\cos\theta,\sin\theta)$.

Angles are measured anticlockwise from the positive x-axis. $\tan\theta$ is the gradient of the line from the centre.

[[fig:cast]] Each letter tells you which ratios are positive there. The label shows the matching angle.

## Trig graphs
>> Sine and cosine are waves that go up and down between 1 and $-1$. Cosine is the same wave as sine, moved along by 90°. Tan shoots off to infinity every 180°.
<< graph, asym
[[fig:plot 0 370 -1.4 1.5 | f sin(x*pi/180) | g cos(x*pi/180) | ax θ° ; y | t 95 1.18 sin θ | t 345 1.18 cos θ | alt Graphs of sin θ and cos θ from 0 to 360 degrees. Both waves stay between −1 and 1.]] $y=\sin\theta$ starts at 0 and $y=\cos\theta$ starts at 1.

| Graph | Repeats every | Range | Asymptotes |
|---|---|---|---|
| $\sin\theta$ | 360° | $-1$ to $1$ | none |
| $\cos\theta$ | 360° | $-1$ to $1$ | none |
| $\tan\theta$ | 180° | all values | 90°, 270°, ... |

Useful symmetries: $\sin(180^\circ-\theta)=\sin\theta$, $\cos(-\theta)=\cos\theta$, and $\sin\theta=\cos(90^\circ-\theta)$.

=== cards
Coordinates of the point at angle $\theta$ on the unit circle :: $(\cos\theta,\sin\theta)$
Period of $\tan\theta$ :: 180°
Period of $\sin2\theta$ :: 180°
$\sin(180^\circ-\theta)$ :: $\sin\theta$
$\cos(360^\circ-\theta)$ :: $\cos\theta$
When does the ambiguous case happen? :: When you use the sine rule to find an angle
Which ratio is positive between 180° and 270°? :: tan
Asymptotes of $y=\tan\theta$ between 0° and 360° :: 90° and 270°
Range of $y=3\cos\theta+1$ :: $-2\le y\le4$

=== questions
? Which of these is equal to $\sin200^\circ$?
* $-\sin20^\circ$
- $\sin20^\circ$
- $\cos20^\circ$
- $-\sin160^\circ$
! 200° is 20° past 180°, where sine is negative.
> Which quarter of the circle is 200° in?

? What is the maximum value of $y=5-2\sin\theta$?
* 7
- 5
- 3
- 2
! The smallest value of $\sin\theta$ is $-1$, which gives $5+2$.
> Which value of $\sin\theta$ makes $y$ biggest?

? How many times does $y=\cos3\theta$ complete its wave between 0° and 360°?
* 3
- 1
- 6
- $\frac13$
! It repeats every 120°.
> The 3 squashes the graph sideways.

#? [3] A triangle has sides 8 cm, 11 cm and 15 cm. Find its largest angle in degrees, to 1 decimal place.
= 103.1 ° ;; acos((64+121-225)/176)/deg
! $\cos\theta=\frac{8^2+11^2-15^2}{2(8)(11)}=-0.2273$
! A negative cosine means the angle is obtuse.
> It's opposite the 15 cm side.

#? [4] In triangle $ABC$, $AB=10$, $BC=7$ and angle $A=40^\circ$. Angle $C$ is obtuse. Find angle $C$, in degrees, to 1 decimal place.
= 113.3 ° ;; 180-asin(10*sin(40*deg)/7)/deg
! $\sin C=\frac{10\sin40^\circ}{7}=0.9183$
! The acute value is 66.7°, so the obtuse one is 113.3°.
> Your calculator gives the acute angle.

#? [3] A triangle has area 30 cm² and two sides of 8 cm and 10 cm. The angle between them is acute. Find it in degrees, to 1 decimal place.
= 48.6 ° ;; asin(.75)/deg
! $\frac12(8)(10)\sin\theta=30$, so $\sin\theta=0.75$
> Use $\frac12ab\sin C$.

#? [2] $\sin\theta=\frac{5}{13}$ and $\theta$ is obtuse. Find the exact value of $\cos\theta$.
= -12/13 ;; -12/13
! A 5, 12, 13 triangle gives $\frac{12}{13}$. Cosine is negative between 90° and 180°.
> Sketch a triangle, then think about the sign.

@? [4] Two ships leave a port. One sails 12 km on a bearing of 040°. The other sails 9 km on a bearing of 110°. Show that they end up about 12.3 km apart.
+ The angle between the paths is $110^\circ-40^\circ=70^\circ$
+ Uses the cosine rule: $d^2=12^2+9^2-2(12)(9)\cos70^\circ$
+ $d^2=151.1$
+ $d=12.29$, which is 12.3 km to 3 significant figures
! Show a value with more figures than the one you're asked to show.
> Draw it. What is the angle at the port?

@? [3] The depth of water in a harbour is modelled by $D=6+2.5\sin(30t)^\circ$, where $t$ is hours after midnight. State the greatest depth and find the first time it happens.
+ Greatest depth is 8.5 m
+ Needs $\sin(30t)^\circ=1$, so $30t=90$
+ $t=3$, so 3 am
! Sine can't be more than 1.
> When is sine at its biggest?
