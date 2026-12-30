---
id: vectors
title: Vectors in two dimensions
short: Vectors (2D)
ref: 10.1–10.5
level: Year 1
needs: gcse-geometry, gcse-trig
blurb: Magnitude, direction, position vectors, and proving things about shapes.
---
## Writing vectors
>> A vector is a journey: so far across and so far up. It doesn't matter where you start, only how far you go and which way.
<< vector
$$\mathbf a=\begin{pmatrix}3\\-2\end{pmatrix}=3\mathbf i-2\mathbf j$$

$\mathbf i$ is one step right and $\mathbf j$ is one step up. To add vectors, add the parts. In handwriting, underline them.

Two vectors are **parallel** if one is a multiple of the other. $6\mathbf i-4\mathbf j=2(3\mathbf i-2\mathbf j)$, so it's parallel to $3\mathbf i-2\mathbf j$.

## Magnitude and direction
>> The across and up parts make a right-angled triangle. Pythagoras gives the length and tan gives the angle.
<< magnitude, pythag, soh
$$\lvert x\mathbf i+y\mathbf j\rvert=\sqrt{x^2+y^2}\qquad \tan\theta=\frac yx$$

Always draw a sketch to see which quarter the vector points into, because $\tan^{-1}$ can give an angle in the wrong one.

A **unit vector** has length 1. To make one, divide by the magnitude: $\hat{\mathbf a}=\frac{\mathbf a}{\lvert\mathbf a\rvert}$.

::: worked A vector of a given length
Find the vector of magnitude 20 in the direction of $3\mathbf i-4\mathbf j$.

The magnitude of $3\mathbf i-4\mathbf j$ is 5, so multiply by 4: $12\mathbf i-16\mathbf j$.
:::

## Position vectors
>> A position vector says where a point is, starting from the origin. To get from $A$ to $B$, go back from $A$ to the origin and then out to $B$. That's $-\mathbf a+\mathbf b$.
<< vector
$$\overrightarrow{AB}=\mathbf b-\mathbf a$$

[[fig:vectors]] Going from $A$ to $B$ is the same as going from $A$ to $O$ and then from $O$ to $B$.

The distance between two points is $\lvert\overrightarrow{AB}\rvert$.

## Geometry with vectors
>> There may be two different routes to the same point. Write both, using unknown numbers for "some of the way along". They must match, so the amounts of $\mathbf a$ must be equal and the amounts of $\mathbf b$ must be equal.
<< vector, simul
- To show that three points are **collinear**, show that two vectors between them are parallel and share a point.
- If $P$ divides $AB$ in the ratio $m:n$, then $\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}$.
- In a parallelogram $ABCD$, $\overrightarrow{AB}=\overrightarrow{DC}$.

=== cards
$\overrightarrow{AB}$ in terms of position vectors :: $\mathbf b-\mathbf a$
Magnitude of $x\mathbf i+y\mathbf j$ :: $\sqrt{x^2+y^2}$
How do you find a unit vector? :: Divide the vector by its magnitude
When are two vectors parallel? :: When one is a multiple of the other
How do you show that $A$, $B$ and $C$ are on a straight line? :: Show that $\overrightarrow{AB}$ and $\overrightarrow{BC}$ are parallel. They share the point $B$
$P$ divides $AB$ in the ratio $2:3$. What is $\overrightarrow{AP}$? :: $\frac25\overrightarrow{AB}$
Midpoint of $AB$ as a position vector :: $\frac12(\mathbf a+\mathbf b)$
$ABCD$ is a parallelogram. Which vector equals $\overrightarrow{AB}$? :: $\overrightarrow{DC}$

=== questions
? $A$ is $(2,5)$ and $B$ is $(6,-1)$. What is $\overrightarrow{AB}$?
* $4\mathbf i-6\mathbf j$
- $-4\mathbf i+6\mathbf j$
- $8\mathbf i+4\mathbf j$
- $4\mathbf i+6\mathbf j$
! $(6-2)\mathbf i+(-1-5)\mathbf j$
> End minus start.

? Which vector is parallel to $2\mathbf i-3\mathbf j$?
* $-4\mathbf i+6\mathbf j$
- $4\mathbf i+6\mathbf j$
- $3\mathbf i-2\mathbf j$
- $2\mathbf i+3\mathbf j$
! It's $-2$ times the original.
> Look for a multiple. It can be negative.

? $P$ is on $AB$ with $AP:PB=3:1$. What is $\overrightarrow{AP}$?
* $\frac34\overrightarrow{AB}$
- $\frac13\overrightarrow{AB}$
- $3\overrightarrow{AB}$
- $\frac14\overrightarrow{AB}$
! There are 4 parts altogether and $AP$ is 3 of them.
> How many parts are there altogether?

#? [2] Find the magnitude of $7\mathbf i-24\mathbf j$.
= 25 ;; hyp(7,24)
! $\sqrt{49+576}=25$
> Use Pythagoras.

#? [3] Find the angle that $-3\mathbf i+4\mathbf j$ makes with $\mathbf i$, in degrees, to 1 decimal place.
= 126.9 ° ;; atan2(4,-3)/deg
! $\tan^{-1}\frac43=53.1^\circ$, and the vector points up and left, so $180-53.1=126.9$
> Sketch it. It points up and to the left.

#? [3] $\lvert k\mathbf i+12\mathbf j\rvert=15$ and $k>0$. Find $k$.
= 9 ;; sqrt(225-144)
! $k^2+144=225$
> Square both sides.

#? [3] $\mathbf a=5\mathbf i+p\mathbf j$ is parallel to $2\mathbf i-6\mathbf j$. Find $p$.
= -15 ;; -15
! $5=2.5\times2$, so $p=2.5\times(-6)=-15$
> Find the multiplier from the $\mathbf i$ parts.

@? [4] $\overrightarrow{OA}=2\mathbf i+\mathbf j$, $\overrightarrow{OB}=5\mathbf i+7\mathbf j$ and $\overrightarrow{OC}=7\mathbf i+11\mathbf j$. Show that $A$, $B$ and $C$ lie on a straight line.
+ $\overrightarrow{AB}=3\mathbf i+6\mathbf j$
+ $\overrightarrow{BC}=2\mathbf i+4\mathbf j$
+ $\overrightarrow{AB}=\frac32\overrightarrow{BC}$, so they are parallel
+ They share the point $B$, so the three points are collinear
! You must mention the common point.
> Find $\overrightarrow{AB}$ and $\overrightarrow{BC}$.

@? [5] In triangle $OAB$, $\overrightarrow{OA}=\mathbf a$ and $\overrightarrow{OB}=\mathbf b$. $M$ is the midpoint of $OA$ and $N$ is the midpoint of $AB$. Prove that $MN$ is parallel to $OB$ and half its length.
+ $\overrightarrow{MA}=\frac12\mathbf a$
+ $\overrightarrow{AB}=\mathbf b-\mathbf a$, so $\overrightarrow{AN}=\frac12(\mathbf b-\mathbf a)$
+ $\overrightarrow{MN}=\frac12\mathbf a+\frac12\mathbf b-\frac12\mathbf a=\frac12\mathbf b$
+ It's a multiple of $\mathbf b$, so $MN$ is parallel to $OB$
+ The multiple is $\frac12$, so $MN$ is half as long as $OB$
! Go from $M$ to $N$ through $A$.
> Write $\overrightarrow{MN}=\overrightarrow{MA}+\overrightarrow{AN}$.

@? [5] $OABC$ is a parallelogram with $\overrightarrow{OA}=\mathbf a$ and $\overrightarrow{OC}=\mathbf c$. $P$ is on $AC$ with $AP:PC=1:2$. $OP$ is extended to meet $AB$ at $Q$. Find the ratio $AQ:QB$.
+ $\overrightarrow{OP}=\mathbf a+\frac13(\mathbf c-\mathbf a)=\frac23\mathbf a+\frac13\mathbf c$
+ $\overrightarrow{OQ}=\lambda\left(\frac23\mathbf a+\frac13\mathbf c\right)$
+ $\overrightarrow{OQ}=\mathbf a+\mu\mathbf c$, because $Q$ is on $AB$ and $\overrightarrow{AB}=\mathbf c$
+ Compares: $\frac23\lambda=1$, so $\lambda=\frac32$ and $\mu=\frac12$
+ $AQ:QB=1:1$
! Two routes to $Q$ give two equations.
> Write $\overrightarrow{OQ}$ in two different ways.
