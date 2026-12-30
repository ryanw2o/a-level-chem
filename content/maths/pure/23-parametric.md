---
id: parametric
title: Parametric equations
short: Parametric equations
ref: 3.3, 3.4
level: Year 2
needs: gcse-graphs, gcse-algebra
blurb: Curves where x and y each depend on a third variable.
---
## What a parameter does
>> Think of an ant walking on graph paper, with a clock running. One rule tells you how far across it is at each time, and another tells you how far up. Plot the two together and you get its path.
<< function, graph
$$x=f(t)\qquad y=g(t)$$

Each value of $t$ gives one point. To draw the curve, make a table of $t$, $x$ and $y$.

[[fig:plot -5 5 -1 10 | f (x/2)^2+2 | p -4 6 <t = −2 | p -2 3 <t = −1 | p 0 2 _t = 0 | p 2 3 >t = 1 | p 4 6 >t = 2 | alt The curve x = 2t, y = t squared plus 2, with the points for t from −2 to 2 marked]] $x=2t$ and $y=t^2+2$.

## Changing to a Cartesian equation
>> A Cartesian equation has only $x$ and $y$ in it. So get $t$ from one equation and put it into the other. If there's sin and cos, use $\sin^2t+\cos^2t=1$ to make $t$ disappear.
<< rearrange, siden
::: worked Substituting
$x=2t$ gives $t=\frac x2$, so $y=\left(\frac x2\right)^2+2=\frac{x^2}{4}+2$.
:::

::: worked Using an identity
$x=3+5\cos t$, $y=5\sin t-1$

$$\left(\frac{x-3}{5}\right)^2+\left(\frac{y+1}{5}\right)^2=\cos^2t+\sin^2t=1$$
$$(x-3)^2+(y+1)^2=25$$

It's a circle with centre $(3,-1)$ and radius 5.
:::

The domain of the Cartesian equation is the range of $x=f(t)$, and its range is the range of $y=g(t)$.

## Finding points
>> If you want where the curve crosses the x-axis, $y$ is 0 there. Solve that for $t$, then use $t$ to get $x$.
<< solve
- Crosses the x-axis: set $y=0$, find $t$, then find $x$.
- Crosses the y-axis: set $x=0$.
- Meets a line: put both $f(t)$ and $g(t)$ into the line's equation and solve for $t$.

## Modelling
>> The parameter is usually time. That's useful because you know not only the path but also when the object is at each place.
<< solve
A ball with $x=12t$, $y=2+9t-4.9t^2$ lands when $y=0$. Solve for $t$, take the positive root, and put it into $x$ to find how far it went.

=== cards
What is a parameter? :: A third variable that gives both $x$ and $y$
What is a Cartesian equation? :: One with only $x$ and $y$
Which identity removes $t$ from $x=\cos t$, $y=\sin t$? :: $\sin^2t+\cos^2t=1$
$x=a+r\cos t$, $y=b+r\sin t$ :: A circle with centre $(a,b)$ and radius $r$
How do you find where a parametric curve crosses the x-axis? :: Solve $y=0$ for $t$, then find $x$
Where does the domain of the Cartesian equation come from? :: The range of values of $x=f(t)$
Which identity removes $t$ from $x=\tan t$, $y=\sec t$? :: $1+\tan^2t=\sec^2t$

=== questions
? $x=t^2$, $y=2t$. Which point is on the curve?
* $(9,-6)$
- $(-9,6)$
- $(6,9)$
- $(9,3)$
! $t=-3$ gives $x=9$ and $y=-6$.
> $x$ can't be negative.

? What curve is $x=4\cos t$, $y=4\sin t$ for $0\le t\le\pi$?
* The top half of a circle of radius 4
- A whole circle of radius 4
- The right half of a circle of radius 4
- A circle of radius 16
! $\sin t$ is never negative from 0 to $\pi$, so $y\ge0$.
> What values does $y$ take?

? $x=e^t$, $y=e^{2t}$ for all real $t$. What is the Cartesian equation with its domain?
* $y=x^2$, $x>0$
- $y=x^2$, all real $x$
- $y=2x$, $x>0$
- $y=x^2$, $x\ge1$
! $e^{2t}=(e^t)^2$, and $e^t$ is always positive.
> What values can $e^t$ take?

f? [3] $x=t-3$, $y=t^2+4t$. Find $y$ in terms of $x$.
= x^2+10x+21
% E (x+3)^2+4(x+3)
! $t=x+3$, so $y=(x+3)^2+4(x+3)$
> Make $t$ the subject.

f? [3] $x=\sin t$, $y=\cos2t$. Find $y$ in terms of $x$.
= 1-2x^2
% E 1-2x^2
! $\cos2t=1-2\sin^2t$
> Use a double angle formula.

#? [3] $x=2t+1$, $y=t^2-9$. The curve crosses the positive x-axis at $(a,0)$. Find $a$.
= 7 ;; 7
! $t=\pm3$, giving $x=7$ or $x=-5$
> $y=0$ on the x-axis.

#? [4] $x=3t$, $y=\frac3t$ meets the line $x+y=10$ at two points. Find the larger $x$-coordinate.
= 9 ;; 9
! $3t+\frac3t=10$, so $3t^2-10t+3=0$ and $t=3$ or $\frac13$
> Put both expressions into the equation of the line.

@? [4] $x=2+3\cos t$, $y=4+3\sin t$, $0\le t<2\pi$. Show that the curve is a circle, and find the greatest distance of a point on it from the origin.
+ $\left(\frac{x-2}{3}\right)^2+\left(\frac{y-4}{3}\right)^2=1$
+ $(x-2)^2+(y-4)^2=9$, a circle with centre $(2,4)$ and radius 3
+ Distance from the origin to the centre is $\sqrt{20}$
+ Greatest distance is $2\sqrt5+3$
! Go through the centre and out to the far side.
> The furthest point is in line with the centre.

@? [5] A ball is thrown so that $x=8t$ and $y=1.5+6t-5t^2$ metres after $t$ seconds. Find how far it travels horizontally before landing, and its height when $x=4$.
+ Sets $1.5+6t-5t^2=0$
+ $t=1.41$ (rejects the negative root)
+ Distance $=8\times1.41=11.3$ m
+ $x=4$ gives $t=0.5$
+ $y=1.5+3-1.25=3.25$ m
! Keep the full value of $t$ in your calculator.
> It lands when $y=0$.
