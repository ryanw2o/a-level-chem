---
id: binomial-distribution
title: Discrete variables and the binomial distribution
short: Binomial distribution
ref: S4.1
level: Year 1
needs: gcse-data
blurb: Probability distributions, and counting successes in a fixed number of tries.
---
## Discrete random variables
>> A random variable is a number you don't know until you've done the experiment. Its distribution is a table of what the number could be and how likely each value is. The chances have to add up to 1.
<< prob
A capital $X$ is the variable. A small $x$ is a value it can take. $\sum P(X=x)=1$.

::: worked Finding a constant
$P(X=x)=kx$ for $x=1,2,3,4$.

$k+2k+3k+4k=1$, so $k=\frac{1}{10}$. Then $P(X>2)=\frac{3}{10}+\frac{4}{10}=\frac{7}{10}$.
:::

If every value has the same probability, it's a **discrete uniform distribution**.

## When a binomial model fits
>> Think of taking 10 penalties. There's a set number of shots, each one goes in or it doesn't, the chance stays the same, and one shot doesn't affect the next. If all four are true, use the binomial.
<< binom, indep
$X\sim B(n,p)$ if:

1. there's a **fixed number** of trials, $n$
2. each trial has **two outcomes**
3. the **probability** of success, $p$, is constant
4. the trials are **independent**

::: tip Put it in context
"The trials are independent" isn't enough. Write "whether one seed grows doesn't affect whether another one does".
:::

## Calculating binomial probabilities
>> To get exactly 3 successes in 5 tries, you need 3 wins and 2 losses. Multiply those chances. Then multiply by the number of different orders they could come in.
<< nfact, binom, index
$$P(X=r)=\binom nr p^r(1-p)^{n-r}$$

The calculator gives $P(X=r)$ (binomial PD) and $P(X\le r)$ (binomial CD). Turn everything into $\le$:

| You want | Use |
|---|---|
| $P(X<5)$ | $P(X\le4)$ |
| $P(X\ge5)$ | $1-P(X\le4)$ |
| $P(X>5)$ | $1-P(X\le5)$ |
| $P(3\le X\le8)$ | $P(X\le8)-P(X\le2)$ |

[[fig:derive binomial-prob]]

::: mistake Off by one
$P(X\ge5)$ is **not** $1-P(X\le5)$. That throws away the 5. Write out the numbers if you're not sure.
:::

The mean of $B(n,p)$ is $np$ and the variance is $np(1-p)$.

=== cards
The probabilities in a distribution add up to... :: 1
Four conditions for a binomial model :: Fixed number of trials, two outcomes, constant probability, independent trials
$P(X=r)$ for $B(n,p)$ :: $\dbinom nr p^r(1-p)^{n-r}$
$P(X\ge7)$ using $\le$ :: $1-P(X\le6)$
$P(X>7)$ using $\le$ :: $1-P(X\le7)$
$P(4\le X\le9)$ using $\le$ :: $P(X\le9)-P(X\le3)$
Mean of $B(n,p)$ :: $np$
Variance of $B(n,p)$ :: $np(1-p)$
Discrete uniform distribution :: Every value has the same probability

=== questions
? Which of these is $P(X<8)$?
* $P(X\le7)$
- $P(X\le8)$
- $1-P(X\le8)$
- $1-P(X\le7)$
! Less than 8 means 7 or fewer.
> What is the biggest value allowed?

? Cards are dealt from a pack without being put back, and the number of hearts in 5 cards is counted. Why isn't this binomial?
* The probability changes after each card
- There aren't a fixed number of trials
- There are more than two outcomes
- There are too few cards
! Each card taken changes what's left.
> Is $p$ constant?

? $X\sim B(40,0.15)$. What is the mean of $X$?
* 6
- 5.1
- 0.15
- 34
! $40\times0.15$
> $np$

#? [2] $X\sim B(12,0.3)$. Find $P(X=4)$ to 3 significant figures.
= 0.231 ;; bin(12,.3,4)
! $\binom{12}{4}0.3^4\times0.7^8$
> Binomial PD.

#? [3] $X\sim B(20,0.4)$. Find $P(X\ge10)$ to 3 significant figures.
= 0.245 ;; 1-binc(20,.4,9)
! $1-P(X\le9)=1-0.7553$
> Turn it into "1 minus".

#? [3] $X\sim B(25,0.6)$. Find $P(12<X\le18)$ to 3 significant figures.
= 0.773 ;; binc(25,.6,18)-binc(25,.6,12)
! $P(X\le18)-P(X\le12)=0.9264-0.1538$
> 12 isn't included.

#? [3] $P(X=x)=\frac kx$ for $x=1,2,3$. Find $k$ as a fraction.
= 6/11 ;; 1/(1+1/2+1/3)
! $k\left(1+\frac12+\frac13\right)=\frac{11k}{6}=1$
> The probabilities add up to 1.

#? [4] The probability that a seed grows is 0.85. How many seeds must be planted so that the probability of *all* of them growing is less than 0.1?
= 15 ;; Math.floor(ln(.1)/ln(.85))+1
! $0.85^n<0.1$, so $n>\frac{\ln0.1}{\ln0.85}=14.2$
> Solve $0.85^n<0.1$.

@? [5] A call centre finds that 8% of calls are complaints. 50 calls are chosen at random. State a suitable model and one assumption, and find the probability of more than 6 complaints.
+ $X\sim B(50,0.08)$
+ One call being a complaint doesn't affect whether another is
+ $P(X>6)=1-P(X\le6)$
+ $=1-0.8981$
+ $=0.102$
! One faulty product could cause lots of complaints on one day, which would break the assumption.
> More than 6 means 7 or more.

@? [6] A box holds 10 light bulbs. Each is faulty with probability 0.05, independently. Find the probability that a box has at least 2 faulty bulbs. A shop buys 8 boxes. Find the probability that exactly one box has at least 2 faulty bulbs.
+ $X\sim B(10,0.05)$
+ $P(X\ge2)=1-P(X\le1)$
+ $=0.0861$
+ $Y\sim B(8,0.0861)$
+ $P(Y=1)=8(0.0861)(0.9139)^7$
+ $=0.367$
! The answer to one binomial becomes $p$ in the next.
> There are two different binomials here.
