---
id: integration
title: Integration
short: Integration
ref: 8.1–8.4
level: Year 1
needs: gcse-number, gcse-algebra
blurb: Reversing differentiation, definite integrals and areas.
---
## Integrating powers of x
>> It's differentiation backwards. Add 1 to the power, then divide by the new power.
>> $x^2+3$ and $x^2+100$ both differentiate to $2x$. So when you go backwards you can't know the number at the end, and you write $+c$.
<< integ, plusc, index
$$\int ax^n\,dx=\frac{ax^{n+1}}{n+1}+c\qquad(n\ne-1)$$

::: worked Rewrite first
$$\int\left(6x^2-\frac{4}{x^3}\right)dx=\int\left(6x^2-4x^{-3}\right)dx=2x^3+2x^{-2}+c$$
:::

If you know a point on the curve, you can find $c$.

::: worked Finding the curve
$f'(x)=3x^2-4x$ and the curve passes through $(2,5)$.

$f(x)=x^3-2x^2+c$. At $(2,5)$: $8-8+c=5$, so $c=5$.
:::

## Definite integrals and area
>> To find the area under a curve, integrate, put in the right-hand limit, put in the left-hand limit, and subtract. If the area is under the axis, the answer comes out negative.
<< limits, integ
$$\int_a^bf'(x)\,dx=\Big[f(x)\Big]_a^b=f(b)-f(a)$$

[[fig:plot -1 5 -5 7 | a 0 3 x^2-3x | a 3 4.5 x^2-3x | f x^2-3x | t 1.5 -1 A | t 4.15 1.5 B | alt The curve y = x² − 3x. Region A is below the axis from 0 to 3 and region B is above it from 3 to 4.5]] The integral over A is negative. To find a total area, do A and B separately and make both positive.

## Area between curves
>> Take the area under the top graph and cut away the area under the bottom one. You can do it in one go by subtracting the equations first.
<< integ, simul
$$\text{Area}=\int_a^b(\text{top}-\text{bottom})\,dx$$

::: worked A line and a curve
Find the area between $y=x+2$ and $y=x^2$.

They meet where $x^2-x-2=0$, at $x=-1$ and $x=2$.

$$\int_{-1}^2(x+2-x^2)\,dx=\left[\frac{x^2}{2}+2x-\frac{x^3}{3}\right]_{-1}^2=\frac{10}{3}-\left(-\frac76\right)=\frac92$$
:::

[[fig:plot -2.5 3 -1 5.5 | a -1 2 x+2 & x^2 | f x^2 | g x+2 | p -1 1 | p 2 4 | alt The region between the line y = x + 2 and the curve y = x², from x = −1 to x = 2]]

## Integration as a sum
>> Cut the area into very thin strips. Each strip is nearly a rectangle, height $y$ and width $\delta x$. Add them all up and make them thinner and thinner. The stretched S in $\int$ stands for "sum".
<< sigma, limits
$$\lim_{\delta x\to0}\sum_{x=a}^bf(x)\,\delta x=\int_a^bf(x)\,dx$$

If you see a limit of a sum like this in an exam, write it as an integral and work that out.

[[fig:derive area-sum]]

=== cards
$\int x^n\,dx$ :: $\dfrac{x^{n+1}}{n+1}+c$ (when $n\ne-1$)
Why do you need $+c$? :: Constants disappear when you differentiate, so you can't tell what it was
$\int_a^bf'(x)\,dx$ :: $f(b)-f(a)$
What does a negative definite integral mean? :: More of the area is below the x-axis than above it
Area between two graphs :: $\int(\text{top}-\text{bottom})\,dx$
$\displaystyle\lim_{\delta x\to0}\sum_{x=a}^bf(x)\,\delta x$ :: $\displaystyle\int_a^bf(x)\,dx$
How do you find $c$? :: Put in the coordinates of a point on the curve
$\int\sqrt x\,dx$ :: $\frac23x^{\frac32}+c$

=== questions
? What is $\int 10x^4\,dx$?
* $2x^5+c$
- $40x^3+c$
- $10x^5+c$
- $\frac{10x^5}{4}+c$
! Add 1 to the power and divide by 5.
> Reverse the power rule.

? $\int_0^4f(x)\,dx=0$, but $f(x)$ isn't 0 everywhere. What could explain it?
* Equal areas above and below the x-axis
- The limits are the wrong way round
- $f(x)$ is always positive
- The $+c$ was left out
! Areas below the axis count as negative and cancel the ones above.
> What does an area below the axis contribute?

? Which integral equals $\displaystyle\lim_{\delta x\to0}\sum_{x=1}^{4}x^3\,\delta x$?
* $\int_1^4x^3\,dx$
- $\int_1^43x^2\,dx$
- $\int_0^4x^3\,dx$
- $\int_1^4\frac{x^4}{4}\,dx$
! The sum becomes an integral with the same function and limits.
> Swap $\sum$ for $\int$ and $\delta x$ for $dx$.

f? [3] Find $\int\left(3x^2+\frac{2}{x^2}-4\right)dx$.
= +c x^3-2/x-4x
% I 3x^2+2/x^2-4
! $\int(3x^2+2x^{-2}-4)\,dx=x^3-2x^{-1}-4x+c$
> Write $\frac{2}{x^2}$ as $2x^{-2}$.

f? [4] Find $\int\frac{x+3}{\sqrt x}\,dx$.
= +c (2/3)x^(3/2)+6x^(1/2) ;; $\frac23x^{\frac32}+6x^{\frac12}$
% I (x+3)/sqrt(x)
! $\int\left(x^{\frac12}+3x^{-\frac12}\right)dx$
> Split the fraction into two powers.

#? [3] Work out $\int_1^3(x^2-2x)\,dx$ as a fraction.
= 2/3 ;; I(x=>x*x-2*x,1,3)
! $\left[\frac{x^3}{3}-x^2\right]_1^3=(9-9)-\left(\frac13-1\right)=\frac23$
> Put in 3, put in 1, subtract.

f? [4] $\frac{dy}{dx}=6x-5$ and the curve passes through $(1,4)$. Find $y$ in terms of $x$.
= 3x^2-5x+6
% E 3x^2-5x+6
! $y=3x^2-5x+c$. At $(1,4)$: $3-5+c=4$, so $c=6$.
> Integrate, then use the point.

#? [4] Find the area enclosed by $y=6x-x^2$ and the x-axis.
= 36 ;; I(x=>6*x-x*x,0,6)
! It crosses the axis at 0 and 6. $\left[3x^2-\frac{x^3}{3}\right]_0^6=108-72=36$
> Find where it crosses the axis first.

#? [5] Find the area between $y=x^2$ and $y=4x$, as a fraction.
= 32/3 ;; I(x=>4*x-x*x,0,4)
! They meet at $x=0$ and $x=4$. $\left[2x^2-\frac{x^3}{3}\right]_0^4=32-\frac{64}{3}=\frac{32}{3}$
> Which graph is on top between the crossing points?

#? [4] $\int_1^k(2x-3)\,dx=2$ and $k>1$. Find $k$.
= 3 ;; R(k=>k*k-3*k,1.6,9)
! $\left[x^2-3x\right]_1^k=k^2-3k+2=2$, so $k^2-3k=0$ and $k=3$
> Integrate with $k$ as the top limit.

@? [5] Find the total area between $y=x(x-2)$ and the x-axis from $x=0$ to $x=3$.
+ Recognises that the curve is below the axis from 0 to 2
+ $\int_0^2(x^2-2x)\,dx=-\frac43$
+ $\int_2^3(x^2-2x)\,dx=\frac43$
+ Makes both areas positive
+ Total area $=\frac83$
! Integrating straight from 0 to 3 gives 0, which isn't the area.
> Sketch it. Part of the area is below the axis.
