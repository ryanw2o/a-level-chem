---
id: indices-surds
title: Indices and surds
short: Indices and surds
ref: 2.1–2.2
level: Year 1
needs: gcse-number, gcse-algebra
blurb: Exact powers and roots, and how to clear a root from the bottom of a fraction.
---
## Laws of indices
>> A root is a fractional power and "one over" is a negative power. Once everything is written as a power of $x$, there's only one set of rules to follow.
<< index
$$a^m\times a^n=a^{m+n}\qquad \frac{a^m}{a^n}=a^{m-n}\qquad (a^m)^n=a^{mn}\qquad a^{-n}=\frac1{a^n}\qquad a^{\frac mn}=\sqrt[n]{a^m}$$

You'll use these all the time in calculus, because you can only differentiate or integrate once everything is written as powers.

::: worked Getting ready for calculus
$$\frac{3x^2-4}{2\sqrt x}=\frac{3x^2}{2x^{1/2}}-\frac{4}{2x^{1/2}}=\frac32x^{\frac32}-2x^{-\frac12}$$
:::

::: worked Matching the bases
Solve $9^{x}=27^{x-1}$. Write both sides as powers of 3.

$$3^{2x}=3^{3x-3}\quad\Rightarrow\quad 2x=3x-3\quad\Rightarrow\quad x=3$$
:::

## Surds
>> $\sqrt{50}$ hides a square number: $50=25\times2$. The 25 can come out as a 5, which leaves $5\sqrt2$.
>> Treat $\sqrt2$ like a letter. You can add $3\sqrt2+5\sqrt2$, but not $\sqrt2+\sqrt3$.
<< surd
$$\sqrt{ab}=\sqrt a\sqrt b\qquad \sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}$$

To simplify, take out the largest square factor: $\sqrt{72}=\sqrt{36}\sqrt2=6\sqrt2$.

::: mistake Adding under the root
$\sqrt{a+b}$ is not $\sqrt a+\sqrt b$. Check it: $\sqrt{9+16}=5$, but $3+4=7$.
:::

## Rationalising the denominator
>> A fraction looks tidier without a root on the bottom. Multiply the top and bottom by the same thing, chosen so the root disappears. That's just multiplying by 1, so the value doesn't change.
<< surd, expand
| Bottom | Multiply top and bottom by |
|---|---|
| $\sqrt a$ | $\sqrt a$ |
| $a+\sqrt b$ | $a-\sqrt b$ |
| $a-\sqrt b$ | $a+\sqrt b$ |

::: worked Two terms on the bottom
$$\frac{6}{4-\sqrt{10}}=\frac{6(4+\sqrt{10})}{(4-\sqrt{10})(4+\sqrt{10})}=\frac{6(4+\sqrt{10})}{16-10}=4+\sqrt{10}$$
:::

It works because of the difference of two squares: the root terms cancel.

=== cards
$a^{\frac mn}$ as a root :: $\sqrt[n]{a^m}$
$\frac{1}{\sqrt x}$ as a power of $x$ :: $x^{-\frac12}$
Simplify $\sqrt{48}$ :: $4\sqrt3$
How do you rationalise $\frac{1}{a+\sqrt b}$? :: Multiply the top and bottom by $a-\sqrt b$
$(\sqrt a+\sqrt b)(\sqrt a-\sqrt b)$ :: $a-b$
$x\sqrt x$ as a power of $x$ :: $x^{\frac32}$
How do you solve $4^x=8$ without logs? :: Write both sides as powers of 2: $2x=3$, so $x=\frac32$

=== questions
? Write $\frac{x^2}{\sqrt x}$ as a power of $x$.
* $x^{\frac32}$
- $x^{\frac52}$
- $x^{4}$
- $x^{1}$
! $2-\frac12=\frac32$
> $\sqrt x=x^{1/2}$

? Simplify $\sqrt{75}-\sqrt{12}$.
* $3\sqrt3$
- $\sqrt{63}$
- $7\sqrt3$
- $3$
! $5\sqrt3-2\sqrt3=3\sqrt3$
> Find the largest square factor of each.

? What should you multiply the top and bottom of $\frac{2}{3+\sqrt5}$ by to rationalise it?
* $3-\sqrt5$
- $\sqrt5$
- $3+\sqrt5$
- $-3-\sqrt5$
! $(3+\sqrt5)(3-\sqrt5)=9-5=4$, with no root left.
> Aim for a difference of two squares.

f? [2] Write $\frac{5}{2\sqrt[3]{x}}$ in the form $ax^n$.
= (5/2)x^(-1/3) ;; $\frac52x^{-\frac13}$
% E 5/(2x^(1/3))
! $\sqrt[3]x=x^{1/3}$. Moving it to the top makes the power negative.
> Keep the 2 on the bottom. Only the root moves.

f? [3] Write $\frac{(2x+3)^2}{\sqrt x}$ as a sum of powers of $x$.
= 4x^(3/2)+12x^(1/2)+9x^(-1/2)
% E (2x+3)^2/sqrt(x)
! $(2x+3)^2=4x^2+12x+9$
! Take $\frac12$ from each power.
> Expand the top, then divide each term.

#? [2] Find the exact value of $\left(\frac{25}{9}\right)^{-\frac32}$.
= 27/125 ;; (25/9)**-1.5
! $\left(\frac{9}{25}\right)^{\frac32}=\left(\frac35\right)^3=\frac{27}{125}$
> The minus turns the fraction upside down.

#? [3] Solve $8^{x+1}=4^{2x-1}$.
= 5 ;; R(x=>3*(x+1)-2*(2*x-1),0,20)
! $2^{3x+3}=2^{4x-2}$
! $3x+3=4x-2$, so $x=5$
> Both are powers of 2.

#? [2] Write $(3+2\sqrt5)^2$ in the form $a+b\sqrt5$. What is $a$?
= 29 ;; 9+20
! $9+12\sqrt5+20=29+12\sqrt5$
> $(2\sqrt5)^2=20$

#? [3] Rationalise $\frac{8}{\sqrt7-\sqrt3}$. Give the exact answer.
= 2sqrt(7)+2sqrt(3) ;; 8/(sqrt(7)-sqrt(3))
! $\frac{8(\sqrt7+\sqrt3)}{7-3}=2(\sqrt7+\sqrt3)$
> Multiply by $\sqrt7+\sqrt3$.

@? [4] Show that $\frac{4+\sqrt3}{2-\sqrt3}$ can be written as $11+6\sqrt3$.
+ Multiplies the top and bottom by $2+\sqrt3$
+ Expands the top to $8+4\sqrt3+2\sqrt3+3$
+ Works out the bottom as $4-3=1$
+ Simplifies to $11+6\sqrt3$
! In a "show that" question, every step has to be on the page.
> The bottom becomes 1.

@? [4] A rectangle has area $(9+\sqrt{27})$ cm² and width $\sqrt3$ cm. Show that its perimeter is $(6+8\sqrt3)$ cm.
+ Length $=\frac{9+3\sqrt3}{\sqrt3}$
+ Rationalises to get $3\sqrt3+3$
+ Perimeter $=2(3\sqrt3+3+\sqrt3)$
+ Simplifies to $6+8\sqrt3$
! $\frac{9}{\sqrt3}=\frac{9\sqrt3}{3}=3\sqrt3$
> Find the length first.
