---
id: polynomials
title: Polynomials and the factor theorem
short: Polynomials
ref: 2.6
level: Year 1
needs: gcse-algebra
blurb: Dividing polynomials, factorising cubics, and simplifying fractions.
---
## The factor theorem
>> 6 goes into 24 exactly because there's nothing left over. It's the same with brackets: $(x-2)$ goes into a polynomial exactly if there's nothing left over. The quick way to check is to put in $x=2$ and see if you get 0.
<< factor, function
If $f(a)=0$, then $(x-a)$ is a factor of $f(x)$. It works the other way too.

For a factor like $(2x-3)$, use the value that makes it 0: $f\left(\frac32\right)=0$.

::: worked Finding an unknown
$(x+2)$ is a factor of $f(x)=x^3+kx^2-5x+6$. Find $k$.

$$f(-2)=-8+4k+10+6=0\quad\Rightarrow\quad 4k=-8\quad\Rightarrow\quad k=-2$$
:::

::: tip Say why
Finish with "$f(-2)=0$, so $(x+2)$ is a factor". Just writing 0 may lose the last mark.
:::

## Dividing polynomials
>> It's long division with letters. At each step you ask one question: what do I multiply $x$ by to get the first term?
<< polyn, expand
To factorise a cubic:

1. Try small whole numbers, using factors of the constant term, until $f(a)=0$.
2. Divide by $(x-a)$ to get a quadratic.
3. Factorise the quadratic if you can.

::: worked Factorising a cubic
$f(x)=x^3-4x^2+x+6$. Since $f(2)=8-16+2+6=0$, $(x-2)$ is a factor.

Write $x^3-4x^2+x+6=(x-2)(x^2+bx-3)$. The first and last terms are already fixed.

Compare the $x^2$ terms: $b-2=-4$, so $b=-2$.

$$f(x)=(x-2)(x^2-2x-3)=(x-2)(x-3)(x+1)$$
:::

Comparing terms like this is often quicker than long division.

## Rational expressions
>> If the top is as "big" as the bottom, some whole amount comes out, just as $\frac{17}{5}$ is 3 and a bit.
<< fraction, polyn
To simplify, factorise the top and bottom and cancel. If the power on top is at least as big as the power on the bottom, you can divide:

$$\frac{x^2+3x+5}{x+1}=x+2+\frac{3}{x+1}$$

Check it by multiplying back: $(x+2)(x+1)+3=x^2+3x+5$.

You'll need this form for integration in Year 2.

=== cards
The factor theorem :: If $f(a)=0$, then $(x-a)$ is a factor of $f(x)$
$(3x+1)$ is a factor of $f(x)$. What equals 0? :: $f\left(-\frac13\right)$
First step to factorise a cubic :: Find a value where $f(a)=0$, trying factors of the constant
How many real roots can a cubic have? :: 1, 2 or 3
What do you do after finding one factor of a cubic? :: Divide to get a quadratic, then factorise it
How do you show a cubic has only one real root? :: Show that the quadratic factor has a negative discriminant

=== questions
? $f(x)=x^3-7x+6$. Which is a factor?
* $(x+3)$
- $(x+1)$
- $(x-3)$
- $(x+2)$
! $f(-3)=-27+21+6=0$
> Test $x=-3,-1,3$ and $-2$.

? $(2x-1)$ is a factor of $g(x)$. Which statement must be true?
* $g\left(\frac12\right)=0$
- $g(1)=0$
- $g\left(-\frac12\right)=0$
- $g(2)=0$
! $2x-1=0$ when $x=\frac12$.
> What value of $x$ makes the bracket 0?

? $f(x)=(x-1)(x^2+2x+5)$. How many real roots does $f(x)=0$ have?
* 1
- 2
- 3
- 0
! The discriminant of $x^2+2x+5$ is $4-20=-16$, so it gives no more roots.
> Check the discriminant of the quadratic.

#? [3] $(x-3)$ is a factor of $2x^3-5x^2+kx-6$. Find $k$.
= -1 ;; -(54-45-6)/3
! $f(3)=54-45+3k-6=0$, so $3k=-3$ and $k=-1$
> Put $x=3$ in and set it equal to 0.

#? [4] $f(x)=x^3+ax^2+bx-12$ has factors $(x-2)$ and $(x+3)$. Find $a$.
= 3 ;; 3
! $f(2)=8+4a+2b-12=0$, so $2a+b=2$
! $f(-3)=-27+9a-3b-12=0$, so $3a-b=13$
! Adding gives $5a=15$, so $a=3$ and $b=-4$
> Use the factor theorem twice, then solve the pair of equations.

f? [4] Factorise $x^3-2x^2-5x+6$ completely.
= (x-1)(x-3)(x+2)
% E x^3-2x^2-5x+6
! $f(1)=0$, so $(x-1)$ is a factor.
! $(x-1)(x^2-x-6)=(x-1)(x-3)(x+2)$
> Try $x=1$ first.

f? [4] Factorise $2x^3+x^2-13x+6$ completely.
= (x-2)(x+3)(2x-1)
% E 2x^3+x^2-13x+6
! $f(2)=16+4-26+6=0$
! $(x-2)(2x^2+5x-3)=(x-2)(2x-1)(x+3)$
> Try $x=2$.

f? [3] Simplify $\frac{x^3-9x}{x^2-x-6}$.
= x(x+3)/(x+2)
% E (x^3-9x)/(x^2-x-6)
! $\frac{x(x-3)(x+3)}{(x-3)(x+2)}=\frac{x(x+3)}{x+2}$
> Take out a factor of $x$ on top.

#? [3] $\frac{2x^2+5x+9}{x+1}$ can be written as $2x+3+\frac{A}{x+1}$. Find $A$.
= 6 ;; 2-5+9
! $(2x+3)(x+1)=2x^2+5x+3$, so 6 is left over.
> Multiply back and see what's missing.

@? [5] $f(x)=x^3-x^2-x-15$. Show that $(x-3)$ is a factor, and that $f(x)=0$ has only one real root.
+ $f(3)=27-9-3-15=0$
+ States that $(x-3)$ is therefore a factor
+ $f(x)=(x-3)(x^2+2x+5)$
+ Discriminant of $x^2+2x+5$ is $4-20=-16<0$, so it has no real roots
+ Concludes that $x=3$ is the only real root
! Completing the square, $(x+1)^2+4>0$, works too.
> After dividing, look at the quadratic that's left.
