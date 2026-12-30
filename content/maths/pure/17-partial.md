---
id: partial-fractions
title: Partial fractions
short: Partial fractions
ref: 2.6, 2.10
level: Year 2
needs: gcse-algebra, gcse-equations
blurb: Simplifying algebraic fractions and splitting them into parts you can integrate or expand.
---
## Simplifying algebraic fractions
>> Factorise everything first. Then you can cancel any bracket that multiplies the whole top and the whole bottom.
<< fraction, factorise
::: worked Factorise, then cancel
$$\frac{x^2-9}{x^2+x-12}=\frac{(x-3)(x+3)}{(x+4)(x-3)}=\frac{x+3}{x+4}$$
:::

If the power on top is as big as the power on the bottom, the fraction is **improper**. Divide first, so you get a whole part plus a proper fraction.

$$\frac{x^2+3x+5}{x+1}=x+2+\frac{3}{x+1}$$

## Splitting into partial fractions
>> You know how to add $\frac12+\frac13$ to get $\frac56$. This goes the other way: start with the answer and find the pieces. Put letters on top of each piece, then choose clever values of $x$ that make brackets vanish.
<< pfrac, fraction, simul
$$\frac{px+q}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}$$

::: worked Two brackets
$$\frac{7x-1}{(x+1)(x-3)}=\frac{A}{x+1}+\frac{B}{x-3}$$

Multiply by the whole denominator: $7x-1=A(x-3)+B(x+1)$

$x=3$: $20=4B$, so $B=5$.

$x=-1$: $-8=-4A$, so $A=2$.

$$\frac{2}{x+1}+\frac{5}{x-3}$$
:::

::: tip Check with one value
Put in an easy number such as $x=0$. Here $\frac{-1}{-3}=\frac13$ and $2-\frac53=\frac13$.
:::

## Repeated factors
>> If a bracket is squared, it needs two pieces: one with the bracket and one with the bracket squared.
<< pfrac, expand
$$\frac{\cdots}{(x-a)(x-b)^2}=\frac{A}{x-a}+\frac{B}{x-b}+\frac{C}{(x-b)^2}$$

::: worked A squared bracket
$$\frac{9}{(x+2)(x-1)^2}=\frac{A}{x+2}+\frac{B}{x-1}+\frac{C}{(x-1)^2}$$

$$9=A(x-1)^2+B(x+2)(x-1)+C(x+2)$$

$x=1$: $9=3C$, so $C=3$. $x=-2$: $9=9A$, so $A=1$.

Compare the $x^2$ terms: $0=A+B$, so $B=-1$.
:::

The specification only asks for denominators up to three linear factors or one squared factor.

=== cards
First step in simplifying an algebraic fraction :: Factorise the top and bottom
When is an algebraic fraction improper? :: When the power on top is at least as big as the power on the bottom
What do you do with an improper fraction before splitting it? :: Divide it first
Form for $\frac{1}{(x-a)(x-b)}$ :: $\dfrac{A}{x-a}+\dfrac{B}{x-b}$
Form for $\frac{1}{(x-a)(x-b)^2}$ :: $\dfrac{A}{x-a}+\dfrac{B}{x-b}+\dfrac{C}{(x-b)^2}$
Quick way to find $A$ and $B$ :: Put in values of $x$ that make a bracket 0
What are partial fractions used for? :: Integrating and binomial expansions

=== questions
? What is $\frac{x^2-4}{x^2-2x}$ in its simplest form?
* $\frac{x+2}{x}$
- $\frac{4}{2x}$
- $\frac{x-2}{x}$
- $\frac{2}{x}$
! $\frac{(x-2)(x+2)}{x(x-2)}=\frac{x+2}{x}$
> Factorise the top and bottom.

? Which form should you use for $\frac{5x+1}{(x-2)(x+3)^2}$?
* $\frac{A}{x-2}+\frac{B}{x+3}+\frac{C}{(x+3)^2}$
- $\frac{A}{x-2}+\frac{B}{(x+3)^2}$
- $\frac{A}{x-2}+\frac{B}{x+3}$
- $\frac{A}{x-2}+\frac{B}{x+3}+\frac{C}{x+3}$
! A squared bracket needs one fraction for each power.
> How many fractions does a repeated bracket need?

? What must you do first to split $\frac{x^2}{(x-1)(x+2)}$?
* Divide, because it's improper
- Square root the top
- Put $x=0$
- Differentiate
! The top and bottom both have degree 2.
> Compare the powers on the top and bottom.

#? [3] $\frac{5x+4}{(x+2)(x-1)}=\frac{A}{x+2}+\frac{B}{x-1}$. Find $A$.
= 2 ;; (5*-2+4)/(-3)
! $5x+4=A(x-1)+B(x+2)$. At $x=-2$: $-6=-3A$.
> Put $x=-2$.

#? [4] $\frac{x+7}{(x-1)(x+1)^2}=\frac{A}{x-1}+\frac{B}{x+1}+\frac{C}{(x+1)^2}$. Find $B$.
= -2 ;; -(8/4)
! $x=1$: $8=4A$, so $A=2$. Compare $x^2$: $0=A+B$, so $B=-2$.
> Find $A$ first, then compare the $x^2$ terms.

f? [4] Write $\frac{8x-7}{(2x-1)(x-2)}$ in partial fractions.
= 2/(2x-1)+3/(x-2)
% E (8x-7)/((2x-1)(x-2))
! $8x-7=A(x-2)+B(2x-1)$. $x=2$: $9=3B$. $x=\frac12$: $-3=-\frac32A$.
> Use $x=2$ and $x=\frac12$.

f? [5] Write $\frac{2x^2+5x-1}{(x+1)(x+2)}$ as a number plus partial fractions.
= 2-4/(x+1)+3/(x+2)
% E (2x^2+5x-1)/((x+1)(x+2))
! $2+\frac{-x-5}{(x+1)(x+2)}$
! $-x-5=A(x+2)+B(x+1)$ gives $A=-4$ and $B=3$
> The whole number part is the ratio of the $x^2$ terms.

@? [4] Show that $\frac{4}{x^2-4}-\frac{1}{x-2}$ simplifies to $-\frac{1}{x+2}$.
+ Factorises $x^2-4=(x-2)(x+2)$
+ Common denominator: $\frac{4-(x+2)}{(x-2)(x+2)}$
+ $\frac{2-x}{(x-2)(x+2)}$
+ Uses $2-x=-(x-2)$ and cancels
! Watch for brackets that are the negative of each other.
> The common denominator is $(x-2)(x+2)$.

@? [5] Express $\frac{6x^2+x+3}{x(x+1)^2}$ in partial fractions.
+ $\frac Ax+\frac{B}{x+1}+\frac{C}{(x+1)^2}$
+ $6x^2+x+3=A(x+1)^2+Bx(x+1)+Cx$
+ $x=0$: $A=3$
+ $x=-1$: $8=-C$, so $C=-8$
+ $x^2$ terms: $6=A+B$, so $B=3$
! Check with $x=1$: $\frac{10}{4}=2.5$ and $3+\frac32-2=2.5$.
> You need three fractions.
