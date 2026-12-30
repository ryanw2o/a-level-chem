---
id: proof
title: Proof
short: Proof
ref: 1.1
level: Year 1
needs: gcse-algebra
blurb: Deduction, exhaustion, counter-examples and contradiction.
---
## Proof by deduction
>> You start from something everyone agrees is true and take small, certain steps until you reach what you want. Trying a few numbers isn't enough, because the next number might break the rule.
>> The trick is to write "any even number" in letters. If $n$ is any whole number, $2n$ is always even.
<< even, expand
Use these building blocks, where $n$ is an integer:

| Number | Write it as |
|---|---|
| Even | $2n$ |
| Odd | $2n+1$ |
| Consecutive integers | $n$, $n+1$ |
| Multiple of 5 | $5n$ |

::: worked Squares of odd numbers
Prove that the square of any odd number is 1 more than a multiple of 4.

Let the odd number be $2n+1$, where $n$ is an integer.

$$(2n+1)^2=4n^2+4n+1=4(n^2+n)+1$$

$n^2+n$ is an integer, so this is 1 more than a multiple of 4. ∎
:::

To prove that something is always positive, complete the square: $x^2-6x+11=(x-3)^2+2\ge2>0$.

::: tip Finish with words
Write a last line that says what you've proved. There's often a mark for it.
:::

## Exhaustion and counter-examples
>> Exhaustion means checking every single case. That works when there are only a few, or when everything falls into a few types.
>> To show that a claim is false, you only need one example where it fails.
<< even
**Exhaustion:** split into cases that cover everything. For example, every integer is $3k$, $3k+1$ or $3k+2$.

**Counter-example:** "$n^2+n+41$ is prime for every positive integer $n$" is false, because $n=41$ gives $41(41+1+1)=41\times43$.

## Proof by contradiction
>> Pretend the opposite is true and follow it until something impossible happens. If the opposite can't be true, the original must be.
>> It's how a detective rules out a suspect: if they'd done it, they'd have been in two places at once.
<< even, fraction
This is Year 2 content. The steps are always the same:

1. Assume the opposite of what you want to prove.
2. Work logically until you reach something impossible.
3. Say that this contradicts the assumption, so the original statement is true.

The specification names two proofs that you must know:

[[fig:derive root2]]

[[fig:derive primes]]

=== cards
How do you write any odd number? :: $2n+1$, where $n$ is an integer
What does it take to disprove a statement? :: One counter-example
What is proof by exhaustion? :: Checking every possible case
First line of a proof by contradiction :: Assume the opposite of the statement
How do you show a quadratic is always positive? :: Complete the square
In the proof that $\sqrt2$ is irrational, what is the contradiction? :: $a$ and $b$ are both even, but were assumed to have no common factor
In the proof about primes, what is $N$? :: The product of all the primes on the list, plus 1
If $a^2$ is even, what do you know about the integer $a$? :: It is even

=== questions
? Which value of $n$ is a counter-example to "$2^n+1$ is prime for every positive integer $n$"?
* $n=3$
- $n=1$
- $n=2$
- $n=4$
! $2^3+1=9$, which isn't prime. The others give 3, 5 and 17.
> Work out each one and look for one that isn't prime.

? You want to prove by contradiction that there is no largest even number. What do you assume?
* There is a largest even number
- There is no largest even number
- Every even number is less than some odd number
- There are infinitely many odd numbers
! Assume $N$ is the largest. Then $N+2$ is even and larger, which is a contradiction.
> Assume the opposite of the statement.

? Which expression is always odd when $n$ is an integer?
* $4n^2+6n+1$
- $3n+1$
- $n^2+1$
- $n^2+n$
! $4n^2+6n+1=2(2n^2+3n)+1$, which has the form $2k+1$.
> Which one can you write as 2 × (an integer) + 1?

@? [3] Prove that the sum of any three consecutive integers is a multiple of 3.
+ Writes the integers as $n$, $n+1$, $n+2$
+ Adds them to get $3n+3=3(n+1)$
+ States that $n+1$ is an integer, so the sum is a multiple of 3
! You could use $n-1$, $n$ and $n+1$, which add up to $3n$.
> Call the first one $n$.

@? [3] Prove that $x^2+8x+20>0$ for every real value of $x$.
+ Completes the square: $(x+4)^2+4$
+ States that $(x+4)^2\ge0$
+ Concludes that the expression is at least 4, so it is always positive
! Showing that the discriminant is negative also works if you say the graph is U-shaped.
> A square is never negative.

@? [4] Prove that the difference between the squares of two consecutive odd numbers is always a multiple of 8.
+ Writes them as $2n+1$ and $2n+3$ (or $2n-1$ and $2n+1$)
+ Forms $(2n+3)^2-(2n+1)^2$
+ Simplifies to $8n+8$
+ Writes it as $8(n+1)$ and concludes that it's a multiple of 8
! Expanding gives $4n^2+12n+9-4n^2-4n-1$.
> Consecutive odd numbers differ by 2.

@? [4] Prove by exhaustion that $n^2$ is never 2 more than a multiple of 3, for any integer $n$.
+ Uses the three cases $n=3k$, $n=3k+1$ and $n=3k+2$
+ $(3k)^2=3(3k^2)$, which is a multiple of 3
+ $(3k+1)^2=3(3k^2+2k)+1$ and $(3k+2)^2=3(3k^2+4k+1)+1$, which are both 1 more than a multiple of 3
+ Concludes that the cases cover every integer, so the statement is true
! Saying that the cases cover every integer is part of the proof.
> What remainders can $n$ leave when you divide by 3?

@? [4] Prove by contradiction that if $n^2$ is odd then $n$ is odd.
+ Assumes that $n^2$ is odd and $n$ is even
+ Writes $n=2k$, so $n^2=4k^2=2(2k^2)$
+ States that this makes $n^2$ even
+ States the contradiction and concludes that $n$ must be odd
! Make it clear which statement you assumed.
> Assume $n^2$ is odd but $n$ isn't.

@? [4] Prove by contradiction that there are no integers $a$ and $b$ with $6a+9b=20$.
+ Assumes that integers $a$ and $b$ exist with $6a+9b=20$
+ Divides by 3 or factorises to get $2a+3b=\frac{20}{3}$
+ States that $2a+3b$ is an integer but $\frac{20}{3}$ isn't
+ States the contradiction and concludes that no such integers exist
! The left side is always a multiple of 3, and 20 isn't.
> What do 6 and 9 have in common?

@? [4] A student writes: "$x^2>9$, so $x>3$." Explain the mistake and give the correct statement.
+ Gives a counter-example such as $x=-4$, where $16>9$ but $-4<3$
+ Explains that negative values also have squares greater than 9
+ States that $x^2>9$ means $x>3$ or $x<-3$
+ Uses "or", or the union of two sets, rather than "and"
! The statement works in the other direction: $x>3$ does imply $x^2>9$.
> Try a negative number.
