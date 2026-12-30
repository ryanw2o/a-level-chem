---
id: vectors-3d
title: Vectors in three dimensions
short: Vectors (3D)
ref: 10.1–10.5
level: Year 2
needs: gcse-geometry, gcse-trig
blurb: The same ideas as 2D with one more direction.
---
## Adding a third direction
>> As well as across and up, there's now a direction coming out of the page. Everything works the same, with one extra number.
<< vector, magnitude, pythag
$$\mathbf a=x\mathbf i+y\mathbf j+z\mathbf k=\begin{pmatrix}x\\y\\z\end{pmatrix}\qquad\lvert\mathbf a\rvert=\sqrt{x^2+y^2+z^2}$$

The distance between $(x_1,y_1,z_1)$ and $(x_2,y_2,z_2)$ is

$$\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$$

[[fig:derive dist-3d]]

::: worked Distance between two points
$A(1,4,-2)$ and $B(3,1,4)$: $\overrightarrow{AB}=2\mathbf i-3\mathbf j+6\mathbf k$

$\lvert\overrightarrow{AB}\rvert=\sqrt{4+9+36}=7$
:::

## Angles
>> Draw a triangle with the lengths you know. If all three sides come from Pythagoras, the cosine rule gives any angle.
<< soh, magnitude
**Angle with an axis:** if $\mathbf a$ makes an angle $\theta_x$ with the x-axis, then $\cos\theta_x=\frac{x}{\lvert\mathbf a\rvert}$. It works the same way for $y$ and $z$.

**Angle in a triangle:** find all three side lengths, then use the cosine rule.

::: tip You don't need the scalar product
It isn't in A-Level Maths, though it is in Further Maths. The cosine rule always does the job.
:::

## Solving geometric problems
>> Go from the start to the end by a route you know. Lines that are parallel are multiples of each other, and opposite sides of a parallelogram are equal.
<< vector, simul
- Points are **collinear** if the vectors between them are parallel and share a point.
- For a parallelogram $ABCD$, $\overrightarrow{AB}=\overrightarrow{DC}$. That finds a missing corner.
- If $\mathbf a$, $\mathbf b$ and $\mathbf c$ aren't in the same plane and $p\mathbf a+q\mathbf b+r\mathbf c=s\mathbf a+t\mathbf b+u\mathbf c$, then $p=s$, $q=t$ and $r=u$.

=== cards
Magnitude of $x\mathbf i+y\mathbf j+z\mathbf k$ :: $\sqrt{x^2+y^2+z^2}$
Angle between $\mathbf a$ and the z-axis :: $\cos\theta_z=\dfrac{z}{\lvert\mathbf a\rvert}$
How do you find an angle in a 3D triangle? :: Find the three sides, then use the cosine rule
Unit vector in the direction of $\mathbf a$ :: $\dfrac{\mathbf a}{\lvert\mathbf a\rvert}$
$ABCD$ is a parallelogram. Position vector of $D$ :: $\mathbf a+\mathbf c-\mathbf b$
Magnitude of $2\mathbf i+3\mathbf j+6\mathbf k$ :: 7

=== questions
? What is the magnitude of $\mathbf i-2\mathbf j+2\mathbf k$?
* 3
- 1
- 9
- $\sqrt5$
! $\sqrt{1+4+4}=3$
> Square each part, including the negative one.

? Which vector is parallel to $2\mathbf i-\mathbf j+3\mathbf k$?
* $-6\mathbf i+3\mathbf j-9\mathbf k$
- $4\mathbf i-2\mathbf j+3\mathbf k$
- $2\mathbf i+\mathbf j+3\mathbf k$
- $6\mathbf i-3\mathbf j-9\mathbf k$
! It's $-3$ times the original, in all three parts.
> The multiplier has to be the same each time.

? $\mathbf a=3\mathbf i+4\mathbf k$. What angle does it make with the y-axis?
* 90°
- 0°
- 53.1°
- 36.9°
! The $\mathbf j$ part is 0, so $\cos\theta=0$.
> What is the $\mathbf j$ part?

#? [3] Find the distance between $(2,-1,5)$ and $(6,7,4)$.
= 9 ;; hyp(4,8,1)
! $\sqrt{16+64+1}=9$
> Subtract first.

#? [3] Find the angle that $2\mathbf i+3\mathbf j+6\mathbf k$ makes with the z-axis, in degrees, to 1 decimal place.
= 31.0 ° ;; acos(6/7)/deg
! $\cos\theta=\frac67$
> Use the $\mathbf k$ part over the magnitude.

#? [4] $\lvert\mathbf a\rvert=11$ where $\mathbf a=6\mathbf i+k\mathbf j-2\mathbf k$ and $k>0$. Find $k$.
= 9 ;; sqrt(121-40)
! $36+k^2+4=121$
> Square both sides.

#? [5] $A(1,0,2)$, $B(4,1,2)$ and $C(2,3,5)$. Find angle $BAC$ in degrees, to 1 decimal place.
= 64.2 ° ;; acos((10+19-17)/(2*sqrt(190)))/deg
! $AB^2=10$, $AC^2=19$, $BC^2=17$
! $\cos A=\frac{10+19-17}{2\sqrt{10}\sqrt{19}}$
> Find the three lengths, then use the cosine rule.

@? [4] $A(2,1,-3)$, $B(5,3,1)$ and $C(4,0,2)$ are three corners of a parallelogram $ABCD$. Find the coordinates of $D$.
+ $\overrightarrow{AB}=3\mathbf i+2\mathbf j+4\mathbf k$
+ $\overrightarrow{DC}=\overrightarrow{AB}$
+ $D=(4-3,\,0-2,\,2-4)$
+ $D=(1,-2,-2)$
! The letters go round the shape in order, so $AB$ and $DC$ point the same way.
> Sketch and label it in order.

@? [5] $\overrightarrow{OA}=\mathbf i+2\mathbf j-\mathbf k$, $\overrightarrow{OB}=3\mathbf i+\mathbf j+2\mathbf k$ and $\overrightarrow{OC}=7\mathbf i-\mathbf j+8\mathbf k$. Show that $A$, $B$ and $C$ are collinear and find $AB:BC$.
+ $\overrightarrow{AB}=2\mathbf i-\mathbf j+3\mathbf k$
+ $\overrightarrow{BC}=4\mathbf i-2\mathbf j+6\mathbf k$
+ $\overrightarrow{BC}=2\overrightarrow{AB}$, so they're parallel
+ They share $B$, so the points are collinear
+ $AB:BC=1:2$
! Mention the shared point.
> Find $\overrightarrow{AB}$ and $\overrightarrow{BC}$.
