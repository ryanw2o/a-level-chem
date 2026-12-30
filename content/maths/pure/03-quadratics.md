---
id: quadratics
title: Quadratics
short: Quadratics
ref: 2.3
level: Year 1
needs: gcse-algebra, gcse-equations
blurb: Completing the square, the discriminant, and quadratics in disguise.
---
## Completing the square
>> $x^2+6x$ is almost a perfect square. $(x+3)^2$ gives $x^2+6x$ plus an extra 9, so take the 9 off again.
>> Written like this you can see the lowest point. A square can't be less than 0, so the bottom is where the bracket is 0.
<< csq, expand
$$x^2+bx+c=\left(x+\frac b2\right)^2-\left(\frac b2\right)^2+c$$

If there's a number in front of $x^2$, factorise it out of the $x$ terms first.

::: worked A number in front
$$2x^2-12x+7=2(x^2-6x)+7=2\left[(x-3)^2-9\right]+7=2(x-3)^2-11$$

So the minimum point is $(3,-11)$.
:::

$y=a(x+p)^2+q$ has its turning point at $(-p,q)$. It's a minimum if $a>0$ and a maximum if $a<0$.

[[fig:plot -1 7 -13 12 | f 2x^2-12x+7 | v 3 | p 3 -11 >(3, −11) | alt The curve y = 2x² − 12x + 7 with its minimum at (3, −11) and line of symmetry x = 3]] $y=2(x-3)^2-11$

[[fig:derive quad-formula]]

## The discriminant
>> The quadratic formula has a square root in it. If the number under the root is negative, you can't take the root, so there are no answers and the graph misses the axis.
<< disc, quad
For $ax^2+bx+c=0$, the discriminant is $b^2-4ac$.

| Discriminant | Roots | Graph |
|---|---|---|
| $b^2-4ac>0$ | Two different real roots | Crosses the x-axis twice |
| $b^2-4ac=0$ | One repeated root | Touches the x-axis |
| $b^2-4ac<0$ | No real roots | Misses the x-axis |

::: worked Finding a range for *k*
$x^2+kx+9=0$ has no real roots. Find the possible values of $k$.

$$k^2-36<0\quad\Rightarrow\quad -6<k<6$$
:::

::: tip "Real roots"
If a question says "real roots" without "different" or "distinct", use $b^2-4ac\ge0$, because a repeated root counts.
:::

## Hidden quadratics
>> Some equations are quadratics wearing a disguise. If one power is double another, such as $x^4$ and $x^2$, call the smaller one $u$ and it turns into an ordinary quadratic.
<< quad, index
::: worked A quadratic in a power
Solve $x-7\sqrt x+10=0$. Let $u=\sqrt x$, so $x=u^2$.

$$u^2-7u+10=0\quad\Rightarrow\quad (u-2)(u-5)=0$$

$\sqrt x=2$ or $\sqrt x=5$, so $x=4$ or $x=25$.
:::

You'll see this again with $e^{2x}$, $\sin^2x$ and logs. Always change back to $x$ at the end, and check that each value of $u$ is possible.

=== cards
Turning point of $y=a(x+p)^2+q$ :: $(-p,q)$
Discriminant of $ax^2+bx+c$ :: $b^2-4ac$
Condition for two different real roots :: $b^2-4ac>0$
Condition for equal roots :: $b^2-4ac=0$
Condition for no real roots :: $b^2-4ac<0$
Complete the square: $x^2-10x$ :: $(x-5)^2-25$
Substitution for $x^4-5x^2+4=0$ :: $u=x^2$
What does it mean on the graph if $b^2-4ac=0$? :: The curve touches the x-axis
Line of symmetry of $y=ax^2+bx+c$ :: $x=-\dfrac{b}{2a}$

=== questions
? What is the minimum value of $(x-4)^2+7$?
* 7
- 4
- $-4$
- 23
! The square is 0 when $x=4$, which leaves 7.
> When is the squared bracket as small as possible?

? $3x^2-5x+4=0$. How many real roots does it have?
* 0
- 1
- 2
- It depends on $x$
! $25-48=-23$, which is negative.
> Work out $b^2-4ac$.

? What is $x^2+5x$ after completing the square?
* $\left(x+\frac52\right)^2-\frac{25}{4}$
- $(x+5)^2-25$
- $\left(x+\frac52\right)^2-\frac52$
- $\left(x+\frac52\right)^2+\frac{25}{4}$
! Halve the 5, then subtract the square of the half.
> Half of 5 is $\frac52$.

f? [3] Write $3x^2+12x-5$ in the form $a(x+p)^2+q$.
= 3(x+2)^2-17
% E 3x^2+12x-5
! $3(x^2+4x)-5=3\left[(x+2)^2-4\right]-5=3(x+2)^2-17$
> Factorise 3 out of the first two terms.

#? [2] $x^2-8x+k=0$ has equal roots. Find $k$.
= 16 ;; 64/4
! $64-4k=0$, so $k=16$
> Set the discriminant to 0.

#? [3] $kx^2+6x+k=0$ has equal roots, and $k>0$. Find $k$.
= 3 ;; sqrt(9)
! $36-4k^2=0$, so $k^2=9$ and $k=3$
> Here $a$ and $c$ are both $k$.

#? [3] Solve $x^4-7x^2-18=0$. Give the positive real solution.
= 3 ;; R(x=>x**4-7*x*x-18,0,10)
! Let $u=x^2$. Then $(u-9)(u+2)=0$.
! $x^2=9$ gives $x=\pm3$. $x^2=-2$ has no real solutions.
> Let $u=x^2$.

#? [3] A ball's height is $h=1.8+12t-5t^2$ metres after $t$ seconds. Find its greatest height, in metres.
= 9 m ;; 1.8+144/20
! $-5\left[(t-1.2)^2-1.44\right]+1.8=9-5(t-1.2)^2$
! The greatest height is 9 m, when $t=1.2$.
> Complete the square.

#? [4] Solve $2x-9\sqrt x+4=0$. Give the smaller solution as a fraction.
= 1/4 ;; .25
! Let $u=\sqrt x$: $2u^2-9u+4=(2u-1)(u-4)=0$
! $\sqrt x=\frac12$ or $4$, so $x=\frac14$ or $16$
> Let $u=\sqrt x$.

@? [4] The equation $x^2+(k-3)x+4=0$ has two different real roots. Show that $k<-1$ or $k>7$.
+ Uses $b^2-4ac>0$
+ Forms $(k-3)^2-16>0$
+ Finds the critical values $k=-1$ and $k=7$
+ Chooses the outside region, with a reason such as a sketch
! $(k-3)^2=16$ gives $k-3=\pm4$.
> Two different roots means the discriminant is greater than 0.

@? [3] The curve $y=x^2-6x+c$ lies entirely above the x-axis. Find the range of values of $c$, giving a reason.
+ States that there are no real roots, so $b^2-4ac<0$ (or completes the square)
+ $36-4c<0$
+ $c>9$
! From $(x-3)^2+c-9$, the lowest point is at height $c-9$, which must be positive.
> How many times does it cross the axis?
