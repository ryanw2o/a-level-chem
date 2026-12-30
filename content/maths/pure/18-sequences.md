---
id: sequences-series
title: Sequences and series
short: Sequences and series
ref: 4.2–4.6
level: Year 2
needs: gcse-algebra, gcse-ratio
blurb: Arithmetic and geometric sequences, sigma notation, recurrence relations and the two sum proofs.
---
## Sequences and sigma notation
>> A sequence is a list of numbers that follows a rule. A series is what you get when you add the list up. $\sum$ is just a short way to write "add all of these".
<< sigma, function
There are two ways to give a rule:

- **nth term:** $u_n=3n+2$ gives any term straight away.
- **Recurrence relation:** $u_{n+1}=2u_n-1$, $u_1=3$ gives each term from the one before.

$$\sum_{r=1}^4(2r+1)=3+5+7+9=24$$

A sequence is **increasing** if $u_{n+1}>u_n$ for all $n$, **decreasing** if $u_{n+1}<u_n$ for all $n$, and **periodic** if it repeats. The number of terms before it repeats is its **order**.

::: worked A periodic sequence
$u_{n+1}=\frac{1}{1-u_n}$, $u_1=2$ gives $2,\,-1,\,\frac12,\,2,\dots$ so it's periodic with order 3.

To add 30 terms, add one cycle and multiply by 10: $10\times\frac32=15$.
:::

## Arithmetic sequences
>> You add the same number each time. To get to term 10 you add it 9 times, not 10, because you already start at term 1.
<< sigma, simul
$$u_n=a+(n-1)d\qquad S_n=\frac n2\big(2a+(n-1)d\big)=\frac n2(a+l)$$

$a$ is the first term, $d$ is the common difference and $l$ is the last term.

[[fig:derive arith-sum]]

::: tip You can be asked to prove it
The specification says you should know the proof of this sum and of the geometric one below.
:::

## Geometric sequences
>> You multiply by the same number each time. To find that number, divide any term by the one before it.
<< index, percent, sigma
$$u_n=ar^{n-1}\qquad S_n=\frac{a(1-r^n)}{1-r}=\frac{a(r^n-1)}{r-1}$$

[[fig:derive geom-sum]]

::: worked Finding *n* with logs
The first term is 5 and the ratio is 1.2. Which is the first term over 1000?

$5\times1.2^{n-1}>1000$, so $(n-1)\ln1.2>\ln200$ and $n-1>29.06$.

$n=31$
:::

::: mistake Flipping the sign with logs
$\ln0.9$ is negative. If you divide an inequality by it, the sign turns round.
:::

## Sum to infinity
>> Walk half the distance to a wall, then half of what's left, then half again. You keep adding pieces for ever but you never go past the wall. The same happens whenever the ratio is between $-1$ and 1.
<< sigma, ineq
$$S_\infty=\frac{a}{1-r}\qquad\text{only if }\lvert r\rvert<1$$

If $\lvert r\rvert<1$, $r^n$ gets closer and closer to 0. The series is then **convergent**.

## Modelling
>> Ask what happens each year. If the same amount is added, it's arithmetic. If it's multiplied by the same percentage, it's geometric.
<< percent
Savings, wages, training distances and drug doses are common contexts. Say what each letter stands for, and check whether the question wants a **term** or a **sum**.

=== cards
nth term of an arithmetic sequence :: $a+(n-1)d$
Sum of an arithmetic series :: $\dfrac n2\big(2a+(n-1)d\big)$ or $\dfrac n2(a+l)$
nth term of a geometric sequence :: $ar^{n-1}$
Sum of a geometric series :: $\dfrac{a(1-r^n)}{1-r}$
Sum to infinity :: $\dfrac{a}{1-r}$
When does a geometric series converge? :: When $\lvert r\rvert<1$
How do you start the proof of the arithmetic sum? :: Write the sum forwards and backwards, then add the two
How do you start the proof of the geometric sum? :: Write $S_n$ and $rS_n$, then subtract
What is a periodic sequence? :: One that repeats in a cycle
Common ratio from two terms next to each other :: Divide the second by the first
Difference between a sequence and a series :: A series is the sum of the terms of a sequence

=== questions
? A geometric sequence has terms 24, 18, 13.5. What is the sum to infinity?
* 96
- 72
- 32
- It has no sum to infinity
! $r=0.75$, and $\frac{24}{0.25}=96$.
> Find $r$ first.

? $u_{n+1}=5-u_n$ and $u_1=2$. What is $u_{50}$?
* 3
- 2
- 5
- $-48$
! It goes 2, 3, 2, 3, ... and even terms are 3.
> Write out the first few terms.

? How many terms are in $\displaystyle\sum_{r=4}^{20}r^2$?
* 17
- 16
- 20
- 15
! $20-4+1=17$
> Count both ends.

#? [3] An arithmetic sequence has 3rd term 11 and 8th term 31. Find the 20th term.
= 79 ;; 3+19*4
! $5d=20$, so $d=4$ and $a=3$. $u_{20}=3+19\times4=79$
> How many steps is it from the 3rd term to the 8th?

#? [3] Work out $\displaystyle\sum_{r=1}^{40}(3r+2)$.
= 2540 ;; S(r=>3*r+2,1,40)
! It's arithmetic: $a=5$, $l=122$, $n=40$. $\frac{40}{2}(5+122)=2540$
> Find the first and last terms.

#? [4] A geometric series has first term 80 and sum to infinity 200. Find the 4th term.
= 17.28 ;; 80*.6**3
! $\frac{80}{1-r}=200$ gives $r=0.6$. $80\times0.6^3=17.28$
> Use the sum to infinity to find $r$.

#? [4] The first term of a geometric series is 3 and the common ratio is 1.5. Find the least number of terms needed for the sum to be more than 5000.
= 17 ;; Math.ceil(ln(5000/6+1)/ln(1.5))
! $6(1.5^n-1)>5000$, so $1.5^n>834.3$ and $n>\frac{\ln834.3}{\ln1.5}=16.6$
> Set up the sum, then use logs.

#? [4] $x$, $x+4$ and $x+10$ are consecutive terms of a geometric sequence. Find $x$.
= 8 ;; 8
! $\frac{x+4}{x}=\frac{x+10}{x+4}$, so $x^2+8x+16=x^2+10x$ and $x=8$
> The ratio is the same each time.

@? [4] Prove that the sum of the first $n$ terms of an arithmetic series is $S_n=\frac n2\big(2a+(n-1)d\big)$.
+ Writes $S_n=a+(a+d)+\cdots+\big(a+(n-1)d\big)$
+ Writes it in reverse order underneath
+ Adds: $2S_n=n\big(2a+(n-1)d\big)$, because each pair has the same total
+ Divides by 2 to finish
! Say how many pairs there are and what each one adds up to.
> Write the sum forwards, then backwards.

@? [4] Prove that the sum of the first $n$ terms of a geometric series is $S_n=\frac{a(1-r^n)}{1-r}$.
+ Writes $S_n=a+ar+ar^2+\cdots+ar^{n-1}$
+ Multiplies by $r$: $rS_n=ar+ar^2+\cdots+ar^n$
+ Subtracts: $S_n-rS_n=a-ar^n$
+ Factorises and divides: $S_n=\frac{a(1-r^n)}{1-r}$, for $r\ne1$
! Everything in the middle cancels.
> Multiply the whole sum by $r$ and compare.

@? [6] A worker is offered two contracts. A pays £24 000 in year 1 and rises by £1500 each year. B pays £22 000 in year 1 and rises by 8% each year. Compare the total earned in 10 years.
+ A is arithmetic with $a=24000$, $d=1500$
+ $S_{10}=5(48000+13500)=307500$
+ B is geometric with $a=22000$, $r=1.08$
+ $S_{10}=\frac{22000(1.08^{10}-1)}{0.08}$
+ $=318\,704$ to the nearest pound
+ B pays about £11 200 more in total
! It's a sum, not the 10th term.
> One adds and the other multiplies.
