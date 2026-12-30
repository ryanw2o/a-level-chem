---
id: numerical-methods
title: Numerical methods
short: Numerical methods
ref: 9.1–9.5
level: Year 2
needs: gcse-graphs, gcse-number
blurb: Finding roots and areas when algebra can't do it.
---
## Change of sign
>> If a path starts below sea level and ends above it, it must have crossed sea level somewhere between, as long as there are no gaps in the path.
<< function, graph
If $f(x)$ is **continuous** between $a$ and $b$, and $f(a)$ and $f(b)$ have different signs, there's a root between them.

Say all three things: the values, the change of sign, and that $f$ is continuous.

It can go wrong:

- With an asymptote, the sign changes but there's no root, as with $\frac1x$ around 0.
- With two roots close together, or a repeated root, the sign may not change even though there are roots.

::: tip Showing a root to a given accuracy
To show that a root is 1.62 to 2 decimal places, test 1.615 and 1.625.
:::

## Iteration
>> Rearrange the equation to "$x$ = something with $x$ in it". Put in a guess, get a better one, put that in, and keep going. If it works, the numbers settle down on the answer.
<< rearrange, sigma
Rearrange $f(x)=0$ into $x=g(x)$, then use $x_{n+1}=g(x_n)$.

[[fig:staircase]] When $g$ slopes gently up, the steps make a **staircase**.

[[fig:cobweb]] When $g$ slopes down, they make a **cobweb**.

It converges if the graph of $g$ is less steep than $y=x$ near the root, so $\lvert g'(x)\rvert<1$. If it's steeper, the values run away.

## The Newton–Raphson method
>> Stand on the curve at your guess and slide down the tangent until you hit the x-axis. That's your next guess, and it's usually much closer. Do it again.
<< deriv, line
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$

It's in the booklet.

[[fig:derive newton]]

It fails if you start at a stationary point, because $f'(x)=0$ and the tangent never meets the axis. Near a stationary point it can jump far away or find a different root.

## The trapezium rule
>> Cut the area into strips. Join the tops with straight lines so that each strip is a trapezium, then add up the areas. The end heights are used once and the middle ones twice.
<< limits, graph
$$\int_a^by\,dx\approx\frac h2\big[(y_0+y_n)+2(y_1+y_2+\cdots+y_{n-1})\big]\qquad h=\frac{b-a}{n}$$

[[fig:trapezia]] $n$ strips need $n+1$ heights.

[[fig:derive trapezium]]

- If the curve is **convex** (bends up), the answer is an **overestimate**.
- If it's **concave** (bends down), it's an **underestimate**.
- More strips give a better answer.

You can also trap an integral between two sets of rectangles, one below the curve and one above.

=== cards
What does a change of sign show? :: There's a root in between, if the function is continuous
Newton–Raphson formula :: $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$
When does Newton–Raphson fail? :: When $f'(x_n)=0$ or is very close to 0
Trapezium rule :: $\frac h2\big[(\text{first}+\text{last})+2(\text{the rest})\big]$
How many heights do 5 strips need? :: 6
Trapezium rule on a convex curve :: Overestimate
Trapezium rule on a concave curve :: Underestimate
When does $x_{n+1}=g(x_n)$ converge? :: When $\lvert g'(x)\rvert<1$ near the root
Which diagram do you get when $g$ slopes down? :: A cobweb
To show that a root is 2.4 to 1 decimal place, which values do you test? :: 2.35 and 2.45

=== questions
? $f(1)=-2$ and $f(2)=3$, but $f$ has no root between 1 and 2. What could explain it?
* $f$ has an asymptote between 1 and 2
- $f$ has a repeated root
- $f$ is increasing
- $f$ is a cubic
! The function isn't continuous there.
> What could break the graph?

? You start Newton–Raphson at a stationary point. What goes wrong?
* You'd have to divide by 0
- It converges too slowly
- It gives a negative root
- Nothing goes wrong
! $f'(x)=0$, so the tangent is horizontal.
> What is $f'(x)$ there?

? The trapezium rule is used on $y=\ln x$ from 1 to 5. What can you say?
* It's an underestimate
- It's an overestimate
- It's exact
- It could be either
! $\ln x$ is concave, so the chords lie below the curve.
> Sketch it with chords.

#? [3] $x_{n+1}=\sqrt{x_n+5}$ and $x_1=3$. Find $x_3$ to 3 decimal places.
= 2.798 ;; sqrt(sqrt(8)+5)
! $x_2=2.8284$, $x_3=2.798$
> Use the ANS button.

#? [4] Use Newton–Raphson once on $f(x)=x^3-4x-1$, starting at $x_1=2$. Give $x_2$ as a decimal.
= 2.125 ;; 2-(8-8-1)/(12-4)
! $f(2)=-1$ and $f'(2)=8$, so $x_2=2+\frac18$
> $f'(x)=3x^2-4$

#? [3] Use the trapezium rule with 4 strips to estimate $\int_0^2\sqrt{1+x^3}\,dx$, to 3 significant figures.
= 3.28 ;; (f=>.25*(f(0)+f(2)+2*(f(.5)+f(1)+f(1.5))))(x=>sqrt(1+x**3))
! $h=0.5$. Heights: 1, 1.0607, 1.4142, 2.0917, 3
! $\frac{0.5}{2}\big[4+2(4.5666)\big]=3.28$
> $h=0.5$, and there are 5 heights.

#? [4] $f(x)=e^x-3x-2$. Starting at $x_1=2$, use Newton–Raphson to find the root near 2 to 3 decimal places.
= 2.125 ;; R(x=>exp(x)-3*x-2,1.5,3)
! $x_2=2.1392$, $x_3=2.1255$, $x_4=2.1254$
> $f'(x)=e^x-3$. Keep going until 3 decimal places stop changing.

@? [4] Show that $x^3+2x-7=0$ has a root between 1.5 and 1.6, and that it can be rearranged to $x=\sqrt[3]{7-2x}$.
+ $f(1.5)=-0.625$ and $f(1.6)=0.296$
+ There's a change of sign
+ $f$ is continuous, so there's a root between them
+ $x^3=7-2x$, so $x=\sqrt[3]{7-2x}$
! Write the values down. "It changes sign" isn't enough on its own.
> Work out $f(1.5)$ and $f(1.6)$.

@? [5] The trapezium rule with 3 strips is used for $\int_1^4\frac{6}{x}\,dx$. Work out the estimate, say if it's too big or too small, and find the percentage error.
+ Heights 6, 3, 2, 1.5
+ $\frac12\big[7.5+2(5)\big]=8.75$
+ Too big, because the curve is convex
+ Exact value $6\ln4=8.318$
+ Error $\frac{8.75-8.318}{8.318}=5.2\%$
! Divide by the exact value, not by the estimate.
> $h=1$. The exact answer uses ln.
