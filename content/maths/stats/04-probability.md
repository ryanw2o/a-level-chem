---
id: probability
title: Probability
short: Probability
ref: S3.1
level: Year 1
needs: gcse-data
blurb: Venn diagrams, tree diagrams, and independent and mutually exclusive events.
---
## Venn diagrams
>> Draw a circle for each event. The overlap is where both happen. Fill in the overlap first and work outwards, because the overlap is counted in both circles.
<< prob
[[fig:venn]]

- $A\cap B$ is $A$ **and** $B$: the overlap.
- $A\cup B$ is $A$ **or** $B$ or both: everything inside either circle.
- $A'$ is **not** $A$: everything outside $A$.

$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$

[[fig:derive addition-rule]]

## Independent and mutually exclusive events
>> Mutually exclusive means they can't both happen, such as rolling a 2 and a 5 on one dice. Independent means one doesn't affect the other, such as rolling a dice and tossing a coin. They're different ideas.
<< indep, prob
| Type | Meaning | Test |
|---|---|---|
| Mutually exclusive | Can't both happen | $P(A\cap B)=0$, so $P(A\cup B)=P(A)+P(B)$ |
| Independent | One doesn't affect the other | $P(A\cap B)=P(A)\times P(B)$ |

::: worked Testing for independence
$P(A)=0.4$, $P(B)=0.35$ and $P(A\cap B)=0.14$.

$0.4\times0.35=0.14$, which equals $P(A\cap B)$, so they're independent.
:::

::: mistake Testing with words
"They don't seem related" gets no marks. Work out $P(A)\times P(B)$ and compare it with $P(A\cap B)$.
:::

## Tree diagrams
>> Each set of branches is one stage. Multiply as you go along a path. If more than one path gives what you want, add them up.
<< prob, fraction
[[fig:tree]]

The branches from one point always add up to 1. If something is taken and **not** put back, the second set of fractions changes.

::: tip "At least one"
$P(\text{at least one})=1-P(\text{none})$. It's nearly always quicker.
:::

=== cards
$A\cap B$ :: Both $A$ and $B$ happen
$A\cup B$ :: $A$ or $B$ or both happen
$A'$ :: $A$ doesn't happen
$P(A\cup B)$ :: $P(A)+P(B)-P(A\cap B)$
Mutually exclusive :: They can't both happen, so $P(A\cap B)=0$
Independent :: $P(A\cap B)=P(A)\times P(B)$
$P(\text{at least one})$ :: $1-P(\text{none})$
Which part of a Venn diagram do you fill in first? :: The overlap
On a tree diagram, what do you do along a path? :: Multiply

=== questions
? $P(A)=0.5$, $P(B)=0.3$ and $A$ and $B$ are mutually exclusive. What is $P(A\cup B)$?
* 0.8
- 0.65
- 0.15
- 0.2
! There's no overlap to subtract.
> What is $P(A\cap B)$?

? $P(A)=0.5$, $P(B)=0.3$ and $A$ and $B$ are independent. What is $P(A\cup B)$?
* 0.65
- 0.8
- 0.15
- 0.95
! $0.5+0.3-0.15$
> Find the overlap first by multiplying.

? Which region is $A'\cap B$?
* In $B$ but not in $A$
- In $A$ but not in $B$
- Outside both circles
- In both circles
! Not $A$, and $B$.
> Read it as "not $A$ and $B$".

#? [3] $P(A)=0.6$, $P(B)=0.45$ and $P(A\cup B)=0.8$. Find $P(A\cap B)$.
= 0.25 ;; .6+.45-.8
! $0.6+0.45-0.8=0.25$
> Rearrange the addition rule.

#? [3] A bag has 5 red and 3 blue counters. Two are taken without replacement. Find the probability that they're different colours, as a fraction.
= 15/28 ;; 2*5*3/56
! $\frac58\times\frac37+\frac38\times\frac57=\frac{30}{56}$
> There are two ways round.

#? [3] The probability that a bus is late is 0.2 each day, independently. Find the probability that it's late at least once in 5 days, to 3 significant figures.
= 0.672 ;; 1-.8**5
! $1-0.8^5=0.672$
> Start with "never late".

#? [4] $A$ and $B$ are independent. $P(A)=0.4$ and $P(A\cup B)=0.7$. Find $P(B)$.
= 0.5 ;; .3/.6
! Let $P(B)=x$: $0.4+x-0.4x=0.7$, so $0.6x=0.3$
> Write $P(A\cap B)$ as $0.4x$.

@? [5] In a group of 60 students, 35 study maths, 28 study biology and 10 study neither. Find the probability that a student studies both, and decide whether studying maths and studying biology are independent.
+ $60-10=50$ study at least one
+ $35+28-50=13$ study both
+ $P(\text{both})=\frac{13}{60}=0.217$
+ $\frac{35}{60}\times\frac{28}{60}=0.272$
+ These aren't equal, so they aren't independent
! Compare two numbers and then give a conclusion.
> Fill in a Venn diagram first.

@? [4] A game costs £2. You win £5 with probability 0.3 and otherwise win nothing. Two people each play once. Find the probability that exactly one of them wins, and the probability that together they end up with a profit.
+ Exactly one wins: $2\times0.3\times0.7$
+ $=0.42$
+ They pay £4 in total, so one win (£5) or two wins is a profit
+ $0.42+0.09=0.51$
! $1-0.7^2=0.51$ as well.
> How much do they pay between them?
