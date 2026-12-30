---
id: gcse-trig
title: Trigonometry
short: GCSE trigonometry
ref: GCSE Higher
blurb: Right-angled triangles, exact values, and the sine and cosine rules.
leads: trig-ratios, trig-equations, friction
---
## Right-angled triangles
>> For a given angle, every right-angled triangle is the same shape, just bigger or smaller. So the sides are always in the same ratio, and sin, cos and tan are names for those ratios.
<< soh, pythag
$$\sin\theta=\frac{\text{opp}}{\text{hyp}}\qquad\cos\theta=\frac{\text{adj}}{\text{hyp}}\qquad\tan\theta=\frac{\text{opp}}{\text{adj}}$$

To find an angle, use the inverse function: $\theta=\tan^{-1}\left(\frac{\text{opp}}{\text{adj}}\right)$.

## Exact values
>> These all come from two triangles: half a square, and half an equilateral triangle. If you forget one, sketch the triangle.
<< exact, surd
| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin θ | 0 | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | 1 |
| cos θ | 1 | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | 0 |
| tan θ | 0 | $\frac{1}{\sqrt3}$ | 1 | $\sqrt3$ | none |

## Sine and cosine rules
>> Use these when there's no right angle. If you know a side and the angle facing it, use the sine rule. If you don't have a matching pair, use the cosine rule.
<< soh, rearrange
[[fig:triangle]] Side $a$ is opposite angle $A$.

$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}\qquad a^2=b^2+c^2-2bc\cos A\qquad\text{area}=\tfrac12ab\sin C$$

=== cards
$\sin30^\circ$ :: $\frac12$
$\cos30^\circ$ :: $\frac{\sqrt3}{2}$
$\tan45^\circ$ :: 1
$\tan60^\circ$ :: $\sqrt3$
$\cos60^\circ$ :: $\frac12$
$\sin45^\circ$ :: $\frac{\sqrt2}{2}$ (or $\frac{1}{\sqrt2}$)
The cosine rule :: $a^2=b^2+c^2-2bc\cos A$
The sine rule :: $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}$
Area of a triangle from two sides and the angle between them :: $\frac12ab\sin C$

=== questions
? What is the exact value of $\sin60^\circ$?
* $\frac{\sqrt3}{2}$
- $\frac12$
- $\frac{\sqrt2}{2}$
- $\sqrt3$
! Half an equilateral triangle has sides 1, $\sqrt3$ and 2.
> It's bigger than $\sin45^\circ$.

? You know all three sides of a triangle and want an angle. Which rule do you use?
* The cosine rule
- The sine rule
- $\frac12ab\sin C$
- Pythagoras
! With no angle known, there's no matching pair for the sine rule.
> Do you have a side and its opposite angle?

? In a right-angled triangle, $\tan\theta=\frac34$. What is $\cos\theta$?
* $\frac45$
- $\frac35$
- $\frac43$
- $\frac34$
! The sides are 3, 4 and 5. The adjacent is 4 and the hypotenuse is 5.
> Sketch a triangle with opposite 3 and adjacent 4.

#? [2] A right-angled triangle has hypotenuse 12 cm and an angle of 35°. Find the side opposite the 35° angle, in cm.
= 6.88 cm ;; 12*sin(35*deg)
! $12\sin35^\circ=6.88$
> Opposite and hypotenuse means sin.

#? [3] A triangle has sides 7 cm and 9 cm with an angle of 50° between them. Find the third side, in cm.
= 7.00 cm ;; sqrt(49+81-126*cos(50*deg))
! $a^2=7^2+9^2-2(7)(9)\cos50^\circ=49.0$
! $a=7.00$
> Two sides and the angle between them means the cosine rule.

#? [3] In triangle $ABC$, $a=10$, $A=70^\circ$ and $B=40^\circ$. Find $b$.
= 6.84 ;; 10*sin(40*deg)/sin(70*deg)
! $b=\frac{10\sin40^\circ}{\sin70^\circ}=6.84$
> You have a matching pair, $a$ and $A$.

#? [2] Find the exact area of a triangle with sides 6 and 8 and an angle of 60° between them. Give your answer in the form $a\sqrt3$.
= 12sqrt(3) ;; .5*6*8*sin(PI/3)
! $\frac12\times6\times8\times\frac{\sqrt3}{2}=12\sqrt3$
> Use the exact value of $\sin60^\circ$.

#? [3] A triangle has sides 5, 6 and 7. Find the largest angle, in degrees, to 1 decimal place.
= 78.5 ° ;; acos((25+36-49)/60)/deg
! The largest angle is opposite the longest side.
! $\cos A=\frac{25+36-49}{2(5)(6)}=0.2$, so $A=78.5^\circ$
> Which side does the largest angle face?
