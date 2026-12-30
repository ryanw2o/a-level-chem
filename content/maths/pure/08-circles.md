---
id: circles
title: Circles
short: Circles
ref: 3.2
level: Year 1
needs: gcse-geometry
blurb: The equation of a circle, tangents and chords, and where lines meet circles.
---
## The equation of a circle
>> Every point on a circle is the same distance from the centre. The equation is Pythagoras: the distance across squared plus the distance up squared equals the radius squared.
<< pythag, csq
A circle with centre $(a,b)$ and radius $r$ has equation

$$(x-a)^2+(y-b)^2=r^2$$

If it's been expanded, complete the square twice.

::: worked Finding the centre and radius
$$x^2+y^2-6x+4y-12=0$$
$$(x-3)^2-9+(y+2)^2-4-12=0$$
$$(x-3)^2+(y+2)^2=25$$

Centre $(3,-2)$, radius 5.
:::

::: mistake Forgetting the root
The right-hand side is $r^2$. If it says 20, the radius is $\sqrt{20}=2\sqrt5$.
:::

## Tangents and chords
>> A tangent just touches the circle, and it's always at right angles to the radius at that point. If you know the centre and the point, you know the gradient of the radius, so you can flip it to get the tangent.
<< gradient, line
Three facts from GCSE do most of the work:

- The tangent is perpendicular to the radius.
- The perpendicular from the centre bisects a chord.
- The angle in a semicircle is 90°, so if angle $APB$ is 90°, $AB$ is a diameter.

::: worked Equation of a tangent
Find the tangent to $(x-3)^2+(y+2)^2=25$ at $(6,2)$.

The radius from $(3,-2)$ to $(6,2)$ has gradient $\frac43$, so the tangent has gradient $-\frac34$.

$$y-2=-\frac34(x-6)$$
:::

## Lines and circles
>> Put the line's equation into the circle's equation. You get a quadratic, and its discriminant tells you if the line misses, touches or cuts through.
<< simul, disc
| Discriminant | The line |
|---|---|
| Positive | Crosses the circle at two points |
| Zero | Is a tangent |
| Negative | Misses the circle |

To compare a point with a circle, find its distance from the centre and compare it with $r$. For two circles with radii $r_1$ and $r_2$ and centres a distance $d$ apart, they cross at two points when $\lvert r_1-r_2\rvert<d<r_1+r_2$.

=== cards
Equation of a circle with centre $(a,b)$ and radius $r$ :: $(x-a)^2+(y-b)^2=r^2$
How do you find the centre from the expanded equation? :: Complete the square for $x$ and for $y$
Angle between a tangent and the radius :: 90°
What does the perpendicular from the centre do to a chord? :: It cuts the chord in half
A line meets a circle once. What is the discriminant? :: 0
How do you find a circle's centre from three points? :: Find where two perpendicular bisectors cross
How do you tell if a point is inside a circle? :: Its distance from the centre is less than $r$
Two circles touch on the outside. What is the distance between the centres? :: $r_1+r_2$

=== questions
? What are the centre and radius of $(x+4)^2+(y-1)^2=9$?
* $(-4,1)$ and 3
- $(4,-1)$ and 3
- $(-4,1)$ and 9
- $(4,-1)$ and 9
! The signs swap, and $r^2=9$.
> What makes each bracket 0?

? A circle has centre $(2,1)$. The point $(5,3)$ is on it. What is the gradient of the tangent there?
* $-\frac32$
- $\frac23$
- $\frac32$
- $-\frac23$
! The radius has gradient $\frac23$.
> Find the gradient of the radius first.

? The circle $(x-1)^2+(y-2)^2=20$ and the point $(4,5)$. Where is the point?
* Inside the circle
- On the circle
- Outside the circle
- At the centre
! $3^2+3^2=18$, which is less than 20.
> Put the point into the left-hand side.

#? [3] Find the exact radius of $x^2+y^2+10x-2y+8=0$.
= 3sqrt(2) ;; sqrt(18)
! $(x+5)^2-25+(y-1)^2-1+8=0$
! $(x+5)^2+(y-1)^2=18$, so $r=3\sqrt2$
> Complete the square twice.

#? [2] $A(-3,5)$ and $B(9,-1)$ are the ends of a diameter. Find $r^2$.
= 45 ;; (144+36)/4
! The diameter is $\sqrt{12^2+6^2}=\sqrt{180}$. So $r^2=\frac{180}{4}=45$.
> The radius is half the diameter. Take care when you square it.

#? [4] The line $y=x+k$ is a tangent to $x^2+y^2=8$, and $k>0$. Find $k$.
= 4 ;; sqrt(16)
! $2x^2+2kx+k^2-8=0$
! $4k^2-8(k^2-8)=0$, so $k^2=16$
> Substitute, then set the discriminant to 0.

#? [3] A chord of a circle with centre $(1,1)$ and radius 13 has midpoint $(4,5)$. Find the length of the chord.
= 24 ;; 2*sqrt(169-25)
! The distance from the centre to the midpoint is $\sqrt{3^2+4^2}=5$.
! Half the chord is $\sqrt{169-25}=12$.
> There's a right-angled triangle with the radius as its hypotenuse.

f? [4] Find the equation of the tangent to $(x-1)^2+(y-3)^2=10$ at $(2,6)$. Give the expression for $y$.
= 6-(x-2)/3 ;; $-\frac13x+\frac{20}{3}$
% E -x/3+20/3
! The radius has gradient $\frac{6-3}{2-1}=3$, so the tangent has gradient $-\frac13$.
! $y-6=-\frac13(x-2)$
> The tangent is perpendicular to the radius.

@? [4] $P(1,7)$, $Q(9,1)$ and $R(8,8)$. Show that $PQ$ is a diameter of the circle through $P$, $Q$ and $R$.
+ Gradient of $PR=\frac{8-7}{8-1}=\frac17$
+ Gradient of $QR=\frac{8-1}{8-9}=-7$
+ The product is $-1$, so angle $PRQ$ is 90°
+ The angle in a semicircle is 90°, so $PQ$ is a diameter
! You could use Pythagoras instead: $50+50=100$.
> Which angle should be 90°?

@? [6] A circle has equation $x^2+y^2-4x-8y+k=0$. Find the range of values of $k$ for which this is a circle that doesn't touch or cross either axis.
+ Completes the square: $(x-2)^2+(y-4)^2=20-k$
+ The radius must be real and positive, so $k<20$
+ The centre is $(2,4)$, so the nearest axis is 2 away
+ $\sqrt{20-k}<2$
+ $k>16$
+ $16<k<20$
! It has to miss the y-axis, which is closer than the x-axis.
> How far is the centre from each axis?
