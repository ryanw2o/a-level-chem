---
id: integration-methods
title: Integration methods
short: Integration methods
ref: 8.2, 8.5, 8.6
level: Year 2
needs: gcse-algebra, gcse-trig
blurb: Standard integrals, substitution, integration by parts and partial fractions, and how to choose.
---
## Standard integrals
>> Each one is a derivative read backwards. If $\sin3x$ differentiates to $3\cos3x$, then integrating $\cos3x$ has to divide by 3.
<< integ, plusc, chain
| Function | Integral |
|---|---|
| $e^{kx}$ | $\frac1ke^{kx}+c$ |
| $\frac1x$ | $\ln\lvert x\rvert+c$ |
| $\cos kx$ | $\frac1k\sin kx+c$ |
| $\sin kx$ | $-\frac1k\cos kx+c$ |
| $\sec^2kx$ | $\frac1k\tan kx+c$ |
| $(ax+b)^n$ | $\frac{(ax+b)^{n+1}}{a(n+1)}+c$ |

To integrate $\sin^2x$ or $\cos^2x$, change them with a double angle formula first:

$$\sin^2x=\tfrac12(1-\cos2x)\qquad\cos^2x=\tfrac12(1+\cos2x)\qquad\tan^2x=\sec^2x-1$$

## Reversing the chain rule
>> Look for a function and its derivative sitting next to each other. If the top of a fraction is the derivative of the bottom, the answer is ln of the bottom.
<< chain, ln
$$\int\frac{f'(x)}{f(x)}\,dx=\ln\lvert f(x)\rvert+c\qquad\int f'(x)\,[f(x)]^n\,dx=\frac{[f(x)]^{n+1}}{n+1}+c$$

::: worked Guess, differentiate, adjust
$\int x(x^2+1)^5\,dx$. Try $(x^2+1)^6$, which differentiates to $12x(x^2+1)^5$. That's 12 times too big, so the answer is $\frac{1}{12}(x^2+1)^6+c$.
:::

## Substitution
>> Swap the messy part for a single letter, $u$. You must swap everything: every $x$, the $dx$, and the limits. Then it's an easier integral.
<< chain, limits
::: worked With limits
$\int_0^4\frac{x}{\sqrt{2x+1}}\,dx$ with $u=2x+1$.

$\frac{du}{dx}=2$, so $dx=\frac12du$. Also $x=\frac{u-1}{2}$. Limits: $x=0\to u=1$ and $x=4\to u=9$.

$$\int_1^9\frac{u-1}{2\sqrt u}\cdot\frac12\,du=\frac14\int_1^9\left(u^{\frac12}-u^{-\frac12}\right)du=\frac14\left[\tfrac23u^{\frac32}-2u^{\frac12}\right]_1^9=\frac{10}{3}$$
:::

If you change the limits, you don't need to go back to $x$.

## Integration by parts
>> This is for two different types of thing multiplied together, such as $x\cos x$. Pick one to differentiate and one to integrate. Choose so that the new integral is easier than the old one.
<< integ, deriv
$$\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx$$

[[fig:derive parts]]

Choose $u$ to be the first of these you find: **L**ogs, **A**lgebra (powers of $x$), **T**rig, **E**xponentials.

::: worked With *x*
$\int xe^{2x}\,dx$: $u=x$, $\frac{dv}{dx}=e^{2x}$, so $\frac{du}{dx}=1$, $v=\frac12e^{2x}$

$$=\tfrac12xe^{2x}-\int\tfrac12e^{2x}\,dx=\tfrac12xe^{2x}-\tfrac14e^{2x}+c$$
:::

For $\int\ln x\,dx$, write it as $\int1\times\ln x\,dx$ with $u=\ln x$. The answer is $x\ln x-x+c$. With $x^2$, you'll need parts twice.

## Partial fractions
>> A fraction with two brackets on the bottom is hard to integrate. Split it into two simple fractions and each one gives a log.
<< pfrac, ln
$$\int\frac{7x-1}{(x+1)(x-3)}\,dx=\int\left(\frac{2}{x+1}+\frac{5}{x-3}\right)dx=2\ln\lvert x+1\rvert+5\ln\lvert x-3\rvert+c$$

A squared bracket is **not** a log: $\int\frac{3}{(x-1)^2}\,dx=-\frac{3}{x-1}+c$.

## Choosing a method
>> Run down a checklist. Is it standard? Is one bit the derivative of another? Is it a fraction that splits? Is it a product? The first yes is your method.
<< integ
1. Is it standard, or can you rewrite it so that it is?
2. Is one part the derivative of another? Reverse the chain rule.
3. Is it a fraction with factors below? Use partial fractions.
4. Is it a product of two different types? Use parts.
5. Otherwise try the substitution you're given.

**Area under a parametric curve:** $\int y\,dx=\int y\frac{dx}{dt}\,dt$, using limits for $t$.

=== cards
$\int\frac1x\,dx$ :: $\ln\lvert x\rvert+c$
$\int e^{kx}\,dx$ :: $\dfrac1ke^{kx}+c$
$\int\sin kx\,dx$ :: $-\dfrac1k\cos kx+c$
$\int\sec^2x\,dx$ :: $\tan x+c$
$\int\frac{f'(x)}{f(x)}\,dx$ :: $\ln\lvert f(x)\rvert+c$
Integration by parts :: $uv-\displaystyle\int v\dfrac{du}{dx}\,dx$
What order do you choose $u$ in? :: Logs, algebra, trig, exponentials
$\int\ln x\,dx$ :: $x\ln x-x+c$
How do you integrate $\cos^2x$? :: Write it as $\frac12(1+\cos2x)$ first
How do you integrate $\tan^2x$? :: Write it as $\sec^2x-1$ first
What must you change in a substitution? :: The function, the $dx$ and the limits
Area under a parametric curve :: $\displaystyle\int y\dfrac{dx}{dt}\,dt$
$\int\frac{1}{(x-2)^2}\,dx$ :: $-\dfrac{1}{x-2}+c$

=== questions
? What is the best method for $\int x\ln x\,dx$?
* Parts, with $u=\ln x$
- Parts, with $u=x$
- Partial fractions
- Reverse chain rule
! You can differentiate $\ln x$ easily but not integrate it easily.
> L comes first in the list.

? What is $\int\frac{2x}{x^2+5}\,dx$?
* $\ln(x^2+5)+c$
- $\frac{x^2}{x^2+5}+c$
- $2\ln(x^2+5)+c$
- $-\frac{1}{(x^2+5)^2}+c$
! The top is exactly the derivative of the bottom.
> Differentiate the bottom.

? Using $u=x^2+1$, what are the new limits of $\int_1^3f(x)\,dx$?
* 2 and 10
- 1 and 3
- 1 and 9
- 0 and $\sqrt2$
! $1+1=2$ and $9+1=10$
> Put each limit into $u=x^2+1$.

f? [3] Find $\int(\cos3x+e^{-2x})\,dx$.
= +c sin(3x)/3-e^(-2x)/2
% I cos(3x)+e^(-2x)
! Divide by 3 and by $-2$.
> Divide by the number multiplying $x$.

f? [3] Find $\int\sin^2x\,dx$.
= +c x/2-sin(2x)/4
% I sin(x)^2
! $\int\frac12(1-\cos2x)\,dx$
> Use $\cos2x=1-2\sin^2x$.

f? [4] Find $\int x\sin2x\,dx$.
= +c -x cos(2x)/2+sin(2x)/4
% I x sin(2x)
! $u=x$, $v=-\frac12\cos2x$: $-\frac12x\cos2x+\int\frac12\cos2x\,dx$
> By parts with $u=x$.

f? [3] Find $\int\frac{x^2}{x^3+4}\,dx$ for $x>0$.
= +c ln(x^3+4)/3
% I x^2/(x^3+4)
! The derivative of $x^3+4$ is $3x^2$, so adjust by $\frac13$.
> Compare the top with the derivative of the bottom.

#? [4] Work out $\int_0^1\frac{6}{(2x+1)^3}\,dx$ as a fraction.
= 4/3 ;; I(x=>6/(2*x+1)**3,0,1)
! $\left[-\frac{3}{2(2x+1)^2}\right]_0^1=-\frac16+\frac32=\frac43$
> Divide by the new power and by 2.

#? [6] $\int_4^7\frac{5x-7}{(x-1)(x-2)}\,dx=\ln k$. Find the exact value of $k$.
= 125/2 ;; exp(I(x=>(5*x-7)/((x-1)*(x-2)),4,7))
! $\frac{2}{x-1}+\frac{3}{x-2}$
! $\left[2\ln(x-1)+3\ln(x-2)\right]_4^7=2\ln2+3\ln\frac52=\ln\left(4\times\frac{125}{8}\right)$
> Split it first.

@? [6] Use the substitution $u=1+\sqrt x$ to show that $\int_1^9\frac{1}{1+\sqrt x}\,dx=4-2\ln2$.
+ $\sqrt x=u-1$, so $x=(u-1)^2$
+ $\frac{dx}{du}=2(u-1)$
+ Limits 2 and 4
+ $\int_2^4\frac{2(u-1)}{u}\,du=\int_2^4\left(2-\frac2u\right)du$
+ $=\left[2u-2\ln u\right]_2^4=(8-2\ln4)-(4-2\ln2)$
+ $=4-2\ln2$
! $\ln4=2\ln2$
> Make $x$ the subject before you differentiate.

@? [6] Find $\int x^2e^x\,dx$.
+ $u=x^2$, $v=e^x$
+ $x^2e^x-\int2xe^x\,dx$
+ Uses parts again with $u=2x$
+ $\int2xe^x\,dx=2xe^x-\int2e^x\,dx$
+ $=2xe^x-2e^x$
+ $x^2e^x-2xe^x+2e^x+c$
! Keep the second integral in brackets so that its signs change properly.
> You'll need parts twice.

@? [5] A curve has $x=t^2$, $y=\sin t$ for $0\le t\le\pi$. Find the area between the curve and the x-axis.
+ $\int y\frac{dx}{dt}\,dt=\int_0^\pi2t\sin t\,dt$
+ By parts with $u=2t$, $v=-\cos t$
+ $\left[-2t\cos t\right]_0^\pi+\int_0^\pi2\cos t\,dt$
+ $=2\pi+\left[2\sin t\right]_0^\pi$
+ $=2\pi$
! The limits are values of $t$.
> Find $\frac{dx}{dt}$ first.
