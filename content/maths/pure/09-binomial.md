---
id: binomial
title: Binomial expansion
short: Binomial expansion
ref: 4.1
level: Year 1
needs: gcse-algebra, gcse-number
blurb: Expanding high powers of a bracket quickly, and using the result to estimate.
---
## Counting choices
>> $(a+b)^4$ means four brackets multiplied together. To get $a^3b$, you take $b$ from one bracket and $a$ from the other three. There are 4 ways to choose which bracket gives the $b$, so the number in front is 4.
<< nfact, expand
$$n!=n(n-1)(n-2)\cdots1\qquad {}^nC_r=\binom nr=\frac{n!}{r!\,(n-r)!}$$

$0!=1$, and ${}^nC_r={}^nC_{n-r}$. The same numbers make up Pascal's triangle.

## The expansion for a positive whole number power
>> Powers of the first term count down and powers of the second term count up. The two powers in each term always add up to $n$.
<< nfact, index
$$(a+b)^n=a^n+\binom n1a^{n-1}b+\binom n2a^{n-2}b^2+\cdots+b^n$$

::: worked A minus sign and a number
Find the first three terms of $(2-3x)^5$.

$$2^5+\binom51 2^4(-3x)+\binom52 2^3(-3x)^2=32-240x+720x^2$$
:::

::: mistake Not squaring the whole term
$(-3x)^2=9x^2$. Put the whole term in brackets, including its sign and number.
:::

## Finding one term
>> You don't need the whole expansion to find one term. Work out which value of $r$ gives the power you want, and write down only that term.
<< nfact, index
The term with $b^r$ is $\binom nr a^{n-r}b^r$.

::: worked A single coefficient
Find the coefficient of $x^4$ in $\left(1+\frac x2\right)^{10}$.

$$\binom{10}{4}\left(\frac12\right)^4=\frac{210}{16}=\frac{105}{8}$$
:::

To **estimate** a power, choose a small $x$. For $0.98^7$, use $(1-2x)^7$ with $x=0.01$. High powers of a small number are tiny, so you can ignore them.

=== cards
$\binom nr$ as factorials :: $\dfrac{n!}{r!(n-r)!}$
General term of $(a+b)^n$ :: $\dbinom nr a^{n-r}b^r$
How many terms does $(a+b)^n$ have? :: $n+1$
$0!$ :: 1
$\binom72$ :: 21
What do the powers in each term of $(a+b)^n$ add up to? :: $n$
Why can you ignore high powers of $x$ in an estimate? :: When $x$ is small they are close to 0

=== questions
? What is the coefficient of $x^2$ in $(1+x)^8$?
* 28
- 8
- 56
- 16
! $\binom82=28$
> It's $\binom82$.

? How many terms are there in the expansion of $(3+2x)^9$?
* 10
- 9
- 8
- 18
! The powers of $x$ go from 0 to 9.
> Don't forget the constant term.

? Which substitution lets you estimate $1.03^6$ from the expansion of $(1+3x)^6$?
* $x=0.01$
- $x=0.03$
- $x=1.03$
- $x=0.1$
! $1+3x=1.03$ gives $x=0.01$.
> Set $1+3x$ equal to 1.03.

f? [4] Find the first three terms, in ascending powers of $x$, of $(3+x)^5$.
= 243+405x+270x^2
% E 3^5+5*3^4*x+10*3^3*x^2
! $3^5+5(3^4)x+10(3^3)x^2$
> The powers of 3 go down: $3^5$, $3^4$, $3^3$.

f? [4] Find the first three terms, in ascending powers of $x$, of $(2-5x)^6$.
= 64-960x+6000x^2
% E 2^6+6*2^5*(-5x)+15*2^4*(-5x)^2
! $64+6(32)(-5x)+15(16)(25x^2)$
> Put $-5x$ in brackets each time.

#? [3] Find the coefficient of $x^3$ in $(2+3x)^7$.
= 15120 ;; ncr(7,3)*2**4*27
! $\binom73\times2^4\times3^3=35\times16\times27=15120$
> The power of 2 is $7-3$.

#? [3] The coefficient of $x^2$ in $(1+kx)^6$ is 135, and $k>0$. Find $k$.
= 3 ;; sqrt(135/15)
! $15k^2=135$, so $k^2=9$
> $\binom62=15$

#? [4] In the expansion of $(1+px)^n$, the first three terms are $1+20x+160x^2$. Find $n$.
= 5 ;; R(n=>n*(n-1)/2*(20/n)**2-160,2,20)
! $np=20$ and $\frac{n(n-1)}{2}p^2=160$
! $\frac{n-1}{2n}\times400=160$, so $n-1=0.8n$ and $n=5$
> Write two equations and replace $p$ with $\frac{20}{n}$.

#? [4] Find the coefficient of $x^3$ in $(1-2x)(1+x)^6$.
= -10 ;; ncr(6,3)-2*ncr(6,2)
! From $(1+x)^6$: $x^3$ has 20 and $x^2$ has 15.
! $20-2\times15=-10$
> Two different products give $x^3$.

@? [5] Find the first three terms of $\left(1-\frac x4\right)^8$ in ascending powers of $x$, and use them to estimate $0.975^8$.
+ $1+8\left(-\frac x4\right)+28\left(-\frac x4\right)^2$
+ $1-2x+\frac74x^2$
+ Sets $1-\frac x4=0.975$, so $x=0.1$
+ Substitutes: $1-0.2+0.0175$
+ $0.8175$
! The true value is 0.8167, so the estimate is good.
> Find the value of $x$ that turns the bracket into 0.975.
