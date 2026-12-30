---
id: gcse-algebra
title: Algebra: expanding, factorising and rearranging
short: Algebra skills
ref: GCSE Higher
blurb: The skill behind most A-Level marks. Practise until you don't have to think about it.
leads: quadratics, polynomials, partial-fractions
---
## Expanding brackets
>> Everything in the first bracket has to meet everything in the second. Two terms and two terms make four little multiplications.
<< expand
$$(2x-3)(x+5)=2x^2+10x-3x-15=2x^2+7x-15$$

For three brackets, expand two of them first and then multiply by the third.

::: mistake Squaring a bracket
$(x+3)^2$ is not $x^2+9$. Write it as $(x+3)(x+3)=x^2+6x+9$.
:::

## Factorising
>> You're looking for two numbers. For $x^2+7x+12$ they must multiply to make 12 and add to make 7. That's 3 and 4.
<< factorise, expand
Try these in order:

1. **Common factor:** $6x^2-9x=3x(2x-3)$
2. **Difference of two squares:** $a^2-b^2=(a-b)(a+b)$, so $9x^2-25=(3x-5)(3x+5)$
3. **Quadratic:** for $ax^2+bx+c$, find two numbers that multiply to $ac$ and add to $b$

::: worked When the first number isn't 1
Factorise $6x^2+x-12$. Here $ac=-72$, and $9\times(-8)=-72$ with $9+(-8)=1$.

$$6x^2+9x-8x-12=3x(2x+3)-4(2x+3)=(3x-4)(2x+3)$$
:::

## Algebraic fractions
>> You can only cancel things that are multiplied. In $\frac{x+3}{3}$ the 3 on top is being added, so it can't be cancelled.
<< fraction, factorise
Factorise everything first, then cancel whole brackets.

$$\frac{x^2-9}{x^2+5x+6}=\frac{(x-3)(x+3)}{(x+2)(x+3)}=\frac{x-3}{x+2}$$

To add, use a common denominator:

$$\frac{2}{x+1}-\frac{1}{x-2}=\frac{2(x-2)-(x+1)}{(x+1)(x-2)}=\frac{x-5}{(x+1)(x-2)}$$

## Rearranging formulae
>> Think of the formula as a parcel wrapped in layers. To get to the letter you want, take off the outside layer first.
>> If the letter appears twice, collect both on one side and factorise it out.
<< rearrange, factorise
::: worked The letter appears twice
Make $x$ the subject of $y=\frac{2x+1}{x-3}$.

$$y(x-3)=2x+1$$
$$xy-2x=3y+1$$
$$x(y-2)=3y+1$$
$$x=\frac{3y+1}{y-2}$$
:::

You'll use exactly this method to find inverse functions.

=== cards
Expand $(a+b)^2$ :: $a^2+2ab+b^2$
Factorise $a^2-b^2$ :: $(a-b)(a+b)$
When can you cancel in a fraction? :: When something multiplies the whole top and the whole bottom
What do you do first when factorising? :: Take out any common factor
How do you make $x$ the subject if it appears twice? :: Collect the $x$ terms on one side, then factorise $x$ out
$\frac{a}{b}+\frac{c}{d}$ :: $\dfrac{ad+bc}{bd}$
Expand $(a-b)^2$ :: $a^2-2ab+b^2$

=== questions
? Expand $(x-4)^2$.
* $x^2-8x+16$
- $x^2-16$
- $x^2+16$
- $x^2-8x-16$
! $(x-4)(x-4)=x^2-4x-4x+16$
> Write the bracket out twice.

? Factorise $4x^2-49$.
* $(2x-7)(2x+7)$
- $(2x-7)^2$
- $(4x-7)(x+7)$
- $4(x-7)(x+7)$
! It's the difference of two squares, $(2x)^2-7^2$.
> Both parts are square.

? Simplify $\frac{x^2+2x}{x^2-4}$.
* $\frac{x}{x-2}$
- $\frac{2x}{-4}$
- $\frac{x}{x+2}$
- $\frac{1}{x-2}$
! $\frac{x(x+2)}{(x-2)(x+2)}=\frac{x}{x-2}$
> Factorise the top and the bottom.

f? [2] Expand and simplify $(3x-2)(2x+5)$.
= 6x^2+11x-10
% E (3x-2)(2x+5)
! $6x^2+15x-4x-10=6x^2+11x-10$
> You should get four terms, and two of them combine.

f? [3] Expand and simplify $(x+1)(x-2)(x+4)$.
= x^3+3x^2-6x-8
% E (x+1)(x-2)(x+4)
! $(x+1)(x-2)=x^2-x-2$
! $(x^2-x-2)(x+4)=x^3+4x^2-x^2-4x-2x-8=x^3+3x^2-6x-8$
> Multiply two brackets first.

f? [3] Write $\frac{3}{x-1}+\frac{2}{x+4}$ as a single fraction.
= (5x+10)/((x-1)(x+4))
% E 3/(x-1)+2/(x+4)
! $\frac{3(x+4)+2(x-1)}{(x-1)(x+4)}=\frac{5x+10}{(x-1)(x+4)}$
> Multiply each top by the other bottom.

f? [3] Make $x$ the subject of $y=\frac{5x}{x+2}$. Give the expression for $x$ in terms of $y$.
= 2y/(5-y)
% E -2y/(y-5)
! $xy+2y=5x$
! $2y=5x-xy=x(5-y)$
! $x=\frac{2y}{5-y}$
> Get both $x$ terms on the same side.

@? [2] Factorise $2x^2-7x-15$ fully.
+ Finds $-10$ and $3$, which multiply to $-30$ and add to $-7$
+ $(2x+3)(x-5)$
! Expand to check: $2x^2-10x+3x-15$.
> Multiply 2 by $-15$ and find two numbers.

@? [3] Show that $\frac{x^2-x-6}{x^2-9}$ simplifies to $\frac{x+2}{x+3}$.
+ Factorises the top as $(x-3)(x+2)$
+ Factorises the bottom as $(x-3)(x+3)$
+ Cancels $(x-3)$ to reach the answer
! State that $x\ne3$ if you want to be careful, because the original isn't defined there.
> Factorise both before cancelling.
