---
id: functions-modulus
title: Functions and the modulus
short: Functions and modulus
ref: 2.7, 2.8
level: Year 2
needs: gcse-graphs, gcse-algebra
blurb: Domain, range, composite and inverse functions, and graphs with |x|.
---
## Mappings, domain and range
>> A function is a machine. The domain is everything you're allowed to put in, and the range is everything that can come out. Each input must give exactly one output.
<< function, graph
- **Domain:** the set of inputs.
- **Range:** the set of outputs.
- **One-to-one:** each output comes from only one input.
- **Many-to-one:** some outputs come from more than one input, such as $x^2=9$ from both 3 and $-3$.

A **one-to-many** mapping isn't a function. $y=\pm\sqrt x$ gives two outputs for one input.

To find a range, sketch the graph over the domain and read off the heights it reaches.

::: worked Range on a restricted domain
$f(x)=x^2-4x+7$ for $x\ge0$.

$f(x)=(x-2)^2+3$, and $x=2$ is in the domain, so the range is $f(x)\ge3$.
:::

::: mistake Using x for a range
Write a range with $f(x)$ or $y$, not $x$. $x\ge3$ describes inputs.
:::

## Composite functions
>> $fg(x)$ means two machines in a row. The one written closest to $x$ goes first. So do $g$, then put the answer into $f$.
<< function, expand
$$fg(x)=f\big(g(x)\big)$$

::: worked Order matters
$f(x)=x^2$ and $g(x)=x+3$.

$fg(x)=(x+3)^2$ but $gf(x)=x^2+3$.
:::

$f^2(x)$ means $f(f(x))$, not $f(x)$ squared.

## Inverse functions
>> The inverse runs the machine backwards. To find it, write $y=$ the rule, swap $x$ and $y$, and get $y$ on its own again.
<< inverse, rearrange
Only a one-to-one function has an inverse. If a function is many-to-one, you can restrict its domain until it's one-to-one.

::: worked Finding an inverse
$f(x)=\frac{2x+1}{x-3}$, $x\ne3$.

$$y(x-3)=2x+1\quad\Rightarrow\quad xy-2x=3y+1\quad\Rightarrow\quad x=\frac{3y+1}{y-2}$$

So $f^{-1}(x)=\frac{3x+1}{x-2}$, $x\ne2$.
:::

- The graph of $y=f^{-1}(x)$ is the graph of $y=f(x)$ reflected in $y=x$.
- The domain of $f^{-1}$ is the range of $f$. The range of $f^{-1}$ is the domain of $f$.
- $ff^{-1}(x)=x$

## Modulus graphs
>> The modulus sign makes everything positive. On a graph, any part below the x-axis gets folded up, like folding paper along the axis.
<< modulus, line, graph
[[fig:plot -2 6 -3 6 | d 2x-4 @0.4,2 | f abs(2x-4) | p 2 0 _ | t 4.1 5.3 y = |2x − 4| | alt The graph of y equals the modulus of 2x minus 4 is a V shape touching the x-axis at 2. The dashed line shows the part that was folded up]] The part of $y=2x-4$ below the axis is folded up to make a V.

- $y=\lvert f(x)\rvert$: reflect the parts below the x-axis.
- $y=f(\lvert x\rvert)$: throw away the left half, then reflect the right half in the y-axis.

The graph of $y=a\lvert x-b\rvert+c$ is a V with its corner at $(b,c)$. It's upside down if $a<0$.

## Modulus equations and inequalities
>> If $\lvert\text{something}\rvert=5$, then the something is 5 or $-5$. Solve both. Then check, because one answer might not really work.
<< modulus, solve, ineq
::: worked With *x* on both sides
Solve $\lvert2x-1\rvert=x+4$.

**Positive:** $2x-1=x+4$ gives $x=5$.

**Negative:** $-(2x-1)=x+4$ gives $x=-1$.

**Check:** $\lvert9\rvert=9$ and $\lvert-3\rvert=3$, so both work.
:::

For an inequality, sketch both graphs, find where they cross, and see which one is higher.

$\lvert x-a\rvert<b$ means $x$ is within $b$ of $a$, so $a-b<x<a+b$.

=== cards
Domain :: The set of inputs
Range :: The set of outputs
Which function acts first in $fg(x)$? :: $g$
Which functions have an inverse? :: One-to-one functions
The graph of $f^{-1}$ is the graph of $f$ reflected in... :: $y=x$
The domain of $f^{-1}$ is... :: The range of $f$
$ff^{-1}(x)$ :: $x$
How do you draw $y=\lvert f(x)\rvert$? :: Reflect any part below the x-axis in the x-axis
How do you draw $y=f(\lvert x\rvert)$? :: Keep the part where $x\ge0$ and reflect it in the y-axis
Corner of $y=3\lvert x-2\rvert+5$ :: $(2,5)$
$\lvert x-a\rvert<b$ without the modulus :: $a-b<x<a+b$
What does $f^2(x)$ mean? :: $f(f(x))$

=== questions
? $f(x)=3x-1$ and $g(x)=x^2$. What is $fg(2)$?
* 11
- 25
- 20
- 35
! $g(2)=4$, then $f(4)=11$.
> Do $g$ first.

? Which of these has an inverse on the domain given?
* $f(x)=x^2$, $x\ge0$
- $f(x)=x^2$, all real $x$
- $f(x)=\lvert x\rvert$, all real $x$
- $f(x)=\sin x$, $0\le x\le2\pi$
! With $x\ge0$, $x^2$ never repeats a value, so it's one-to-one.
> Which one is one-to-one?

? What is the range of $f(x)=5-2\lvert x-1\rvert$?
* $f(x)\le5$
- $f(x)\ge5$
- $f(x)\le1$
- All real numbers
! It's an upside-down V with its corner at $(1,5)$.
> Where is the corner, and which way up is the V?

f? [3] $f(x)=\frac{3x+2}{x-1}$, $x\ne1$. Find $f^{-1}(x)$.
= (x+2)/(x-3)
% E (x+2)/(x-3)
! $y(x-1)=3x+2$, so $x(y-3)=y+2$ and $x=\frac{y+2}{y-3}$
> Multiply up, then collect the $x$ terms on one side.

f? [3] $f(x)=2e^x-5$. Find $f^{-1}(x)$.
= ln((x+5)/2)
% E ln(x+5)-ln(2)
! $y+5=2e^x$, so $x=\ln\frac{y+5}{2}$
> Get $e^x$ on its own, then take ln.

#? [3] Solve $\lvert3x-2\rvert=x+8$ and give the negative solution.
= -3/2 ;; -6/4
! $-(3x-2)=x+8$ gives $-4x=6$, so $x=-\frac32$. The other solution is $x=5$.
> Make the bracket negative.

#? [3] $f(x)=x^2-6x+2$ for $x\ge k$ has an inverse. Find the smallest possible value of $k$.
= 3 ;; 3
! $f(x)=(x-3)^2-7$. It's one-to-one from the turning point onwards.
> Complete the square.

@? [4] $f(x)=\lvert2x-6\rvert$. Solve $f(x)<x$.
+ $2x-6=x$ gives $x=6$
+ $-(2x-6)=x$ gives $x=2$
+ Sketches both graphs or tests a value between them
+ $2<x<6$
! At $x=3$, $f(3)=0<3$, so it's the region between the two.
> Find where the V meets the line $y=x$.

@? [5] $f(x)=\sqrt{x-2}$ for $x\ge2$ and $g(x)=x^2+6$ for all real $x$. Find $fg(x)$, find $f^{-1}(x)$ and state its domain.
+ $fg(x)=\sqrt{x^2+6-2}$
+ $fg(x)=\sqrt{x^2+4}$
+ $y^2=x-2$, so $x=y^2+2$
+ $f^{-1}(x)=x^2+2$
+ Domain $x\ge0$
! The domain of $f^{-1}$ is the range of $f$, which is $f(x)\ge0$.
> What values can a square root give?

@? [4] The equation $\lvert x-4\rvert+k=\frac12x$ has two solutions. Find the range of possible values of $k$.
+ The V has its corner at $(4,k)$
+ The gradient of the line, $\frac12$, is less than 1, so the line crosses both arms if the corner is below the line
+ At $x=4$ the line has height 2
+ $k<2$
! If $k=2$ the line only touches the corner.
> Where is the corner compared with the line?
