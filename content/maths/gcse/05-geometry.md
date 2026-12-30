---
id: gcse-geometry
title: Geometry, area and volume
short: Geometry
ref: GCSE Higher
blurb: Pythagoras, circle theorems and the formulae that A-Level questions expect you to know.
leads: circles, radians, vectors
---
## Pythagoras and circles
>> Draw a square on each side of a right-angled triangle. The two smaller squares together have exactly the same area as the big one.
<< pythag
$$a^2+b^2=c^2$$

The same rule gives the distance between two points:

$$\text{distance}=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$

Three circle facts come up again and again at A-Level:

- The angle in a semicircle is 90°.
- A tangent meets the radius at 90°.
- The line from the centre at right angles to a chord cuts the chord in half.

## Area and volume
>> Any shape that's the same all the way along, like a tin or a stick of rock, has volume = area of the end × length.
<< rearrange
| Shape | Formula |
|---|---|
| Triangle | $\frac12bh$ or $\frac12ab\sin C$ |
| Trapezium | $\frac12(a+b)h$ |
| Circle | area $\pi r^2$, circumference $2\pi r$ |
| Prism | area of cross-section × length |
| Cylinder | volume $\pi r^2h$, curved surface $2\pi rh$ |

The exam gives you the formulae for cones and spheres if they're needed.

## Similar shapes and parallel lines
>> Two shapes are similar if one is an enlargement of the other. If the lengths double, areas go up 4 times and volumes 8 times.
<< proportion
If the length scale factor is $k$, the area scale factor is $k^2$ and the volume scale factor is $k^3$.

When parallel lines cross another line, alternate angles are equal. You'll need this in mechanics, to find angles on a slope.

=== cards
Distance between $(x_1,y_1)$ and $(x_2,y_2)$ :: $\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$
Angle in a semicircle :: 90°
Angle between a tangent and the radius :: 90°
Area of a trapezium :: $\frac12(a+b)h$
Curved surface area of a cylinder :: $2\pi rh$
Lengths are multiplied by $k$. What happens to volume? :: It's multiplied by $k^3$

=== questions
? A chord is 16 cm long and the circle's radius is 10 cm. How far is the chord from the centre?
* 6 cm
- 8 cm
- 12.8 cm
- 2 cm
! Half the chord is 8. Then $\sqrt{10^2-8^2}=6$.
> The line from the centre cuts the chord in half.

? Two similar cones have heights 4 cm and 12 cm. The small one has volume 5 cm³. What is the volume of the large one?
* 135 cm³
- 15 cm³
- 45 cm³
- 27 cm³
! The length scale factor is 3, so volume is multiplied by $3^3=27$.
> Cube the scale factor.

? $AB$ is the diameter of a circle and $C$ is on the circle. Which angle is 90°?
* $ACB$
- $CAB$
- $ABC$
- None of them
! The angle in a semicircle is at the point on the circle.
> Draw it and join $C$ to both ends.

#? [2] Find the distance between $(-1,2)$ and $(4,14)$.
= 13 ;; hyp(5,12)
! $\sqrt{5^2+12^2}=13$
> Use Pythagoras.

#? [2] A trapezium has parallel sides 5 m and 9 m, and height 4 m. Find its area in m².
= 28 m² ;; .5*(5+9)*4
! $\frac12(5+9)\times4=28$
> Add the parallel sides first.

f? [3] A cylinder has radius $r$ and volume 500. Find its height in terms of $r$.
= 500/(pi r^2)
% E 500/(3.14159265358979*r^2)
! $\pi r^2h=500$, so $h=\frac{500}{\pi r^2}$
> Write the volume formula and rearrange it.

f? [3] A closed cylinder has radius $r$ and height $\frac{500}{\pi r^2}$. Find its total surface area in terms of $r$.
= 2pi r^2+1000/r
% E 2*3.14159265358979*r^2+2*3.14159265358979*r*500/(3.14159265358979*r^2)
! Two circles: $2\pi r^2$
! Curved surface: $2\pi r\times\frac{500}{\pi r^2}=\frac{1000}{r}$
> Two ends plus the curved surface.

@? [3] $A(1,1)$, $B(5,3)$ and $C(3,7)$. Show that angle $ABC$ is 90°.
+ Gradient of $AB=\frac{3-1}{5-1}=\frac12$
+ Gradient of $BC=\frac{7-3}{3-5}=-2$
+ $\frac12\times(-2)=-1$, so $AB$ and $BC$ are perpendicular
! You could also show that $AB^2+BC^2=AC^2$: $20+20=40$.
> Use gradients, or use Pythagoras backwards.
