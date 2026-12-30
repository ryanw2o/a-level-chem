---
id: binomial-general
title: The general binomial expansion
short: General binomial
ref: 4.1
level: Year 2
needs: gcse-number, gcse-algebra
blurb: Expanding brackets with negative and fractional powers, and when it's allowed.
---
## The infinite expansion
>> When the power is a whole number the expansion stops. With a power like $-1$ or $\frac12$ it never stops, so you write the first few terms. For a small $x$, the later terms are tiny.
<< index, fraction
$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\cdots$$

This works for **any** $n$, as long as $\lvert x\rvert<1$. It's in the formula booklet.

::: worked A negative power
$$(1-2x)^{-3}=1+(-3)(-2x)+\frac{(-3)(-4)}{2}(-2x)^2+\cdots=1+6x+24x^2+\cdots$$
:::

You can't use the $\binom nr$ button here, because $n$ isn't a positive whole number.

## Taking out a factor
>> The formula only works when the bracket starts with 1. If it starts with 4, pull the 4 out first. It's under the power too, so it comes out as $4^n$.
<< index, factorise
$$(a+bx)^n=a^n\left(1+\frac{b}{a}x\right)^n$$

::: worked A square root
$$\sqrt{4+x}=4^{\frac12}\left(1+\frac x4\right)^{\frac12}=2\left(1+\frac x8-\frac{x^2}{128}+\cdots\right)=2+\frac x4-\frac{x^2}{64}+\cdots$$
:::

::: mistake Taking out 4 instead of 2
The 4 is inside the bracket with the power, so $4^{\frac12}=2$ comes out.
:::

## When it's valid
>> If $x$ is bigger than 1, its powers grow instead of shrinking and the total never settles. So whatever is sitting in the "$x$" place has to be between $-1$ and 1.
<< ineq, modulus
$(1+kx)^n$ is valid for $\lvert kx\rvert<1$, so $\lvert x\rvert<\frac{1}{\lvert k\rvert}$.

$(a+bx)^n$ is valid for $\lvert x\rvert<\left\lvert\frac ab\right\rvert$.

If you add two expansions, use the smaller range, because both have to work.

## Estimates and partial fractions
>> Splitting a hard fraction into simple pieces lets you expand each piece and add. For an estimate, choose an $x$ that's small and makes the bracket useful.
<< pfrac
::: worked Using partial fractions
$$\frac{3}{(1+x)(1-2x)}=\frac{1}{1+x}+\frac{2}{1-2x}$$
$$=(1-x+x^2)+2(1+2x+4x^2)+\cdots=3+3x+9x^2+\cdots$$

Valid for $\lvert x\rvert<\frac12$.
:::

=== cards
Expansion of $(1+x)^n$ up to $x^2$ :: $1+nx+\dfrac{n(n-1)}{2}x^2$
When is $(1+x)^n$ valid if $n$ isn't a positive whole number? :: $\lvert x\rvert<1$
When is $(1+3x)^{-2}$ valid? :: $\lvert x\rvert<\frac13$
First step for $(9+x)^{\frac12}$ :: Write it as $3\left(1+\frac x9\right)^{\frac12}$
$(1-x)^{-1}$ :: $1+x+x^2+x^3+\cdots$
$(1+x)^{-1}$ :: $1-x+x^2-x^3+\cdots$
Two expansions are valid for $\lvert x\rvert<\frac12$ and $\lvert x\rvert<3$. When is their sum valid? :: $\lvert x\rvert<\frac12$

=== questions
? For which $x$ is the expansion of $(5-2x)^{-1}$ valid?
* $\lvert x\rvert<\frac52$
- $\lvert x\rvert<\frac25$
- $\lvert x\rvert<1$
- $\lvert x\rvert<5$
! $\left\lvert\frac{2x}{5}\right\rvert<1$
> Take out the 5, then look at what's in the $x$ place.

? What is the coefficient of $x$ in $(1+4x)^{\frac12}$?
* 2
- 4
- $\frac12$
- 8
! $\frac12\times4x=2x$
> It's $n$ times the $x$ term.

? What do you take out of $(8+3x)^{\frac13}$ to start the expansion?
* 2
- 8
- $\frac83$
- $\frac13$
! $8^{\frac13}=2$
> The factor is raised to the power too.

f? [4] Expand $(1+3x)^{-2}$ up to and including the term in $x^2$.
= 1-6x+27x^2
% E 1+(-2)*(3x)+(-2)*(-3)/2*(3x)^2
! $1+(-2)(3x)+\frac{(-2)(-3)}{2}(3x)^2$
> Use $n=-2$ and replace $x$ with $3x$.

f? [4] Expand $(1-8x)^{\frac12}$ up to and including the term in $x^2$.
= 1-4x-8x^2
% E 1+(1/2)*(-8x)+(1/2)*(-1/2)/2*(-8x)^2
! $1+\frac12(-8x)+\frac{\frac12\left(-\frac12\right)}{2}(64x^2)$
> $n-1=-\frac12$

f? [5] Expand $\frac{1}{(2+x)^2}$ up to and including the term in $x^2$.
= 1/4-x/4+3x^2/16
% E (1/4)*(1-x+(3/4)*x^2)
! $\frac14\left(1+\frac x2\right)^{-2}=\frac14\left(1-x+\frac34x^2\right)$
> Take out $2^{-2}$.

#? [3] The coefficient of $x^2$ in the expansion of $(1+kx)^{-1}$ is 25 and $k>0$. Find $k$.
= 5 ;; 5
! $(1+kx)^{-1}=1-kx+k^2x^2$, so $k^2=25$
> Expand with $k$ in place.

#? [4] Find the coefficient of $x^3$ in the expansion of $(1-x)^{-4}$.
= 20 ;; 4*5*6/6
! $\frac{(-4)(-5)(-6)}{6}(-x)^3=-20\times-1\,x^3$
> Two minus signs meet here.

@? [6] Find the expansion of $\sqrt{9-x}$ up to $x^2$, state when it's valid, and use $x=1$ to estimate $\sqrt2$.
+ $3\left(1-\frac x9\right)^{\frac12}$
+ $3\left(1-\frac{x}{18}-\frac{x^2}{648}\right)$
+ $3-\frac x6-\frac{x^2}{216}$
+ Valid for $\lvert x\rvert<9$
+ $\sqrt8\approx3-\frac16-\frac{1}{216}=2.8287$
+ $\sqrt8=2\sqrt2$, so $\sqrt2\approx1.4144$
! The true value is 1.41421.
> $\sqrt8=2\sqrt2$

@? [6] $f(x)=\frac{4+x}{(1-x)(2+x)}$. Write it in partial fractions and find its expansion up to $x^2$.
+ $4+x=A(2+x)+B(1-x)$
+ $A=\frac53$ and $B=\frac23$
+ $\frac53(1-x)^{-1}=\frac53(1+x+x^2)$
+ $\frac{2}{3(2+x)}=\frac13\left(1+\frac x2\right)^{-1}$
+ $=\frac13\left(1-\frac x2+\frac{x^2}{4}\right)$
+ Total: $2+\frac32x+\frac74x^2$
! Check with $x=0$: $\frac42=2$.
> Split it first, then expand each part.
