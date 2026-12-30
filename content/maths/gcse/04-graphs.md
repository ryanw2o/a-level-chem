---
id: gcse-graphs
title: Graphs and functions
short: Graphs and functions
ref: GCSE Higher
blurb: Straight lines, the shapes of common curves, and function notation.
leads: straight-lines, graphs-transformations, functions-modulus
---
## Straight-line graphs
>> The gradient tells you how many steps up you take for each step across. In $y=2x+1$ you start at 1 on the y-axis and go up 2 for every 1 across.
<< gradient, line
$$y=mx+c\qquad m=\frac{y_2-y_1}{x_2-x_1}$$

- **Parallel** lines have the same gradient.
- **Perpendicular** lines have gradients that multiply to $-1$. To get one from the other, turn it upside down and change the sign.

[[fig:plot -2 5 -2 7 | f 2x-1 | g 4-x/2 | alt The lines y = 2x − 1 and y = 4 − x/2, which cross at right angles]] The gradients are 2 and $-\frac12$, so the lines are perpendicular. (The axes have different scales, so it doesn't look exact.)

## Shapes of graphs
>> Learn the shapes like faces. A quadratic is a U or an upside-down U. A cubic wiggles from one corner to the opposite one. $\frac1x$ comes in two separate pieces.
<< graph
| Equation | Shape |
|---|---|
| $y=x^2$ | U-shaped, turning at the bottom |
| $y=-x^2$ | Upside-down U |
| $y=x^3$ | Bottom left to top right |
| $y=\frac1x$ | Two pieces that never touch the axes |
| $y=2^x$ | Always positive, and rises faster and faster |

To sketch a graph, find where it crosses the axes. Put $x=0$ for the y-axis and $y=0$ for the x-axis.

## Functions
>> A function is a machine. A number goes in, the rule is applied, and one number comes out. $fg(x)$ means it goes through machine $g$ first, because $g$ is next to the $x$.
<< function
If $f(x)=3x-1$ and $g(x)=x^2$, then:

- $f(4)=11$
- $fg(x)=f(x^2)=3x^2-1$
- $gf(x)=g(3x-1)=(3x-1)^2$

::: mistake The order of *fg*
$fg(x)$ does $g$ first. Read it from the inside out: $f(g(x))$.
:::

=== cards
Gradient between $(x_1,y_1)$ and $(x_2,y_2)$ :: $\dfrac{y_2-y_1}{x_2-x_1}$
Gradients of parallel lines :: Equal
Gradients of perpendicular lines :: They multiply to $-1$
In $fg(x)$, which function goes first? :: $g$
How do you find where a graph crosses the y-axis? :: Put $x=0$
How do you find where a graph crosses the x-axis? :: Put $y=0$ and solve
A line has gradient $\frac34$. What is the gradient of a perpendicular line? :: $-\frac43$

=== questions
? A line has gradient $\frac25$. What is the gradient of a perpendicular line?
* $-\frac52$
- $\frac52$
- $-\frac25$
- $\frac25$
! $\frac25\times\left(-\frac52\right)=-1$
> Flip it and change the sign.

? $f(x)=2x+3$ and $g(x)=x^2$. What is $fg(x)$?
* $2x^2+3$
- $(2x+3)^2$
- $2x^3+3x^2$
- $4x^2+9$
! $g$ goes first, giving $x^2$. Then $f(x^2)=2x^2+3$.
> Which function is next to the $x$?

? Which graph never touches either axis?
* $y=\frac1x$
- $y=x^3$
- $y=2^x$
- $y=x^2-1$
! $\frac1x$ is never 0, and it isn't defined at $x=0$.
> Try putting $x=0$, then $y=0$, into each one.

#? [2] Find the gradient of the line through $(-2,7)$ and $(4,-5)$.
= -2 ;; (-5-7)/(4+2)
! $\frac{-5-7}{4-(-2)}=\frac{-12}{6}=-2$
> Change in $y$ over change in $x$.

#? [2] $f(x)=\frac{x+5}{x-1}$. Find $f(4)$.
= 3 ;; 9/3
! $\frac{9}{3}=3$
> Replace every $x$ with 4.

f? [3] Find the equation of the line through $(2,3)$ that is parallel to $y=4x-7$. Give the expression for $y$.
= 4x-5
% E 4(x-2)+3
! The gradient is 4. $3=4\times2+c$ gives $c=-5$.
> Parallel lines share a gradient. Then use the point to find $c$.

f? [3] $f(x)=x^2-1$ and $g(x)=x+3$. Find $fg(x)$ in its simplest form.
= x^2+6x+8
% E (x+3)^2-1
! $f(x+3)=(x+3)^2-1=x^2+6x+8$
> Put $x+3$ into $f$.

@? [3] Sketch $y=(x-1)(x+3)$. Describe the shape and where it crosses the axes.
+ U-shaped curve
+ Crosses the x-axis at $x=1$ and $x=-3$
+ Crosses the y-axis at $y=-3$
! The turning point is halfway between the roots, at $x=-1$.
> Put $y=0$, then $x=0$.
