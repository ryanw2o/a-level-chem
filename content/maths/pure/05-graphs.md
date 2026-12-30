---
id: graphs-transformations
title: Graphs and transformations
short: Graphs and transformations
ref: 2.7, 2.9
level: Year 1
needs: gcse-graphs
blurb: Cubics, quartics and reciprocals, and how to move, stretch and reflect any graph.
---
## Shapes to know
>> The highest power tells you what the ends do. The roots tell you where it crosses. If a root is repeated, the curve only touches the axis there and bounces back.
<< graph, factorise
| Graph | Shape when the first number is positive |
|---|---|
| Cubic, $x^3$ | Starts bottom left, ends top right, up to two turning points |
| Quartic, $x^4$ | Both ends up, up to three turning points |
| $\frac ax$ | Top right and bottom left, asymptotes $x=0$ and $y=0$ |
| $\frac a{x^2}$ | Both pieces above the x-axis, asymptotes $x=0$ and $y=0$ |

A **repeated root** such as $(x-2)^2$ means the curve touches the axis. A triple root such as $(x-2)^3$ means it flattens as it crosses.

[[fig:plot -3 4 -7 11 | f (x+1)(x-2)^2 | p -1 0 <−1 | p 2 0 _2 | p 0 4 >4 | alt The cubic y = (x+1)(x−2)², crossing the x-axis at −1 and touching it at 2]] $y=(x+1)(x-2)^2$ crosses at $-1$ and touches at 2.

## Sketching curves
>> A sketch isn't a plot. You just need the right shape, the right places on the axes, and the right behaviour at the ends.
<< graph
1. Decide on the shape from the highest power and its sign.
2. Put $y=0$ to find the roots, and see if any are repeated.
3. Put $x=0$ to find where it crosses the y-axis.
4. Label every crossing point and asymptote.

The number of times two graphs cross is the number of solutions when you set them equal.

## Transformations
>> Changes **outside** $f$ do what you expect to $y$. Changes **inside** the bracket affect $x$, and they do the opposite of what you'd expect.
<< function, graph
| New graph | What happens | Point $(p,q)$ goes to |
|---|---|---|
| $y=f(x)+a$ | Up by $a$ | $(p,q+a)$ |
| $y=f(x+a)$ | **Left** by $a$ | $(p-a,q)$ |
| $y=af(x)$ | Stretch in the y-direction, scale factor $a$ | $(p,aq)$ |
| $y=f(ax)$ | Stretch in the x-direction, scale factor $\frac1a$ | $\left(\frac pa,q\right)$ |
| $y=-f(x)$ | Reflection in the x-axis | $(p,-q)$ |
| $y=f(-x)$ | Reflection in the y-axis | $(-p,q)$ |

::: worked Combining transformations
$y=f(x)$ has a maximum at $(6,4)$. Where is the maximum of $y=3f(2x)-5$?

- Inside: $2x=6$, so $x=3$
- Outside: $3\times4-5=7$

The maximum is at $(3,7)$.
:::

::: tip Asymptotes move too
A shift up by 3 moves the asymptote $y=0$ to $y=3$.
:::

=== cards
$y=f(x+3)$ :: A shift of 3 to the left
$y=f(x)-2$ :: A shift of 2 down
$y=f(2x)$ :: A stretch in the x-direction, scale factor $\frac12$
$y=4f(x)$ :: A stretch in the y-direction, scale factor 4
$y=-f(x)$ :: A reflection in the x-axis
$y=f(-x)$ :: A reflection in the y-axis
What does a repeated root look like on a graph? :: The curve touches the x-axis and turns back
Asymptotes of $y=\frac1x$ :: $x=0$ and $y=0$
Asymptotes of $y=\frac{1}{x-2}+3$ :: $x=2$ and $y=3$
What is an asymptote? :: A line that a curve gets closer and closer to but doesn't reach

=== questions
? $y=f(x)$ passes through $(4,6)$. Which point is on $y=f(x-1)+2$?
* $(5,8)$
- $(3,8)$
- $(5,4)$
- $(3,4)$
! $x-1$ inside moves the graph right by 1. The $+2$ outside moves it up by 2.
> Inside does the opposite of what it looks like.

? What transformation takes $y=f(x)$ to $y=f(3x)$?
* A stretch in the x-direction, scale factor $\frac13$
- A stretch in the x-direction, scale factor 3
- A stretch in the y-direction, scale factor 3
- A shift of 3 to the left
! Every x-coordinate is divided by 3.
> It's inside the bracket, so it affects $x$.

? How does $y=x^2(x-5)$ meet the x-axis?
* It touches at 0 and crosses at 5
- It crosses at 0 and touches at 5
- It crosses at 0 and at 5
- It touches at 0 and at $-5$
! $x^2$ is a repeated factor, so the curve touches the axis at 0.
> Which factor is repeated?

? What are the asymptotes of $y=\frac{4}{x+3}-1$?
* $x=-3$ and $y=-1$
- $x=3$ and $y=-1$
- $x=-3$ and $y=1$
- $x=-1$ and $y=-3$
! It's the graph of $\frac4x$ moved left 3 and down 1.
> Move the asymptotes $x=0$ and $y=0$.

#? [2] $y=f(x)$ has a minimum at $(8,-3)$. Find the $y$-coordinate of the minimum of $y=2f(x)+10$.
= 4 ;; 2*-3+10
! $2\times(-3)+10=4$
> Stretch first, then shift.

#? [2] $y=f(x)$ has a maximum at $(9,5)$. Find the $x$-coordinate of the maximum of $y=f(3x+6)$.
= 1 ;; (9-6)/3
! $3x+6=9$, so $x=1$
> The inside of the bracket must equal 9.

f? [3] The curve $y=x^2-4x$ is moved by the vector $\begin{pmatrix}2\\3\end{pmatrix}$. Find the new equation, giving $y$ in terms of $x$.
= (x-2)^2-4(x-2)+3 ;; $x^2-8x+15$
% E x^2-8x+15
! Replace $x$ with $x-2$, then add 3.
! $(x-2)^2-4(x-2)+3=x^2-8x+15$
> Moving right by 2 means replacing $x$ with $x-2$.

f? [3] A cubic crosses the x-axis at $-2$, $1$ and $4$, and the y-axis at 16. Find its equation, giving $y$ in terms of $x$.
= 2(x+2)(x-1)(x-4)
% E 2x^3-6x^2-12x+16
! $y=a(x+2)(x-1)(x-4)$. At $x=0$, $8a=16$, so $a=2$.
> Write the factors with an unknown number in front.

@? [4] Sketch $y=x(x-3)^2$, and use it to find the number of real solutions of $x(x-3)^2=-2$.
+ Cubic shape, from bottom left to top right
+ Passes through the origin and touches the x-axis at $(3,0)$
+ Compares with the horizontal line $y=-2$
+ One real solution, because the line crosses the curve once, where $x<0$
! For $x>0$ the curve is never below the axis.
> Draw the line $y=-2$ on your sketch.

@? [4] Describe fully the transformations that take $y=x^2$ to $y=3(x-4)^2+1$.
+ Translation of 4 to the right
+ Stretch in the y-direction, scale factor 3
+ Translation of 1 up
+ Order: the stretch comes before the shift up
! If you shifted up first, the 1 would be stretched to 3.
> Build it up from the inside.
