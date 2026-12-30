---
id: conditional-probability
title: Conditional probability
short: Conditional probability
ref: S3.2, S3.3
level: Year 2
needs: gcse-data
blurb: Probabilities when you already know something, using formulas, Venn diagrams, tables and trees.
---
## The conditional probability formula
>> "Given that it's raining" throws away every dry day. Only the rainy days are left, so they become your new total. Out of those, how many are what you want?
<< given, prob, fraction
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

Read $P(A\mid B)$ as "the probability of $A$ given $B$". The thing you **know** goes on the bottom.

[[fig:derive conditional]]

Rearranged, it's the rule for multiplying along a tree:

$$P(A\cap B)=P(B)\times P(A\mid B)$$

## Two-way tables and Venn diagrams
>> Cover up everything that isn't in the "given" group. What's left is all that matters.
<< given
| | Left-handed | Right-handed | Total |
|---|---|---|---|
| Plays an instrument | 9 | 41 | 50 |
| Doesn't | 6 | 64 | 70 |
| Total | 15 | 105 | 120 |

$P(\text{instrument}\mid\text{left-handed})=\frac{9}{15}$, but $P(\text{left-handed}\mid\text{instrument})=\frac{9}{50}$. The order matters.

## Tree diagrams backwards
>> A tree goes forwards in time. Sometimes you know the end and want the probability of the start. Find every path that gives the end you know. Your answer is the path you want, divided by all of them.
<< given, prob
::: worked A medical test
1% of people have a condition. The test is positive for 95% of people who have it and for 4% of people who don't. Someone tests positive. What's the probability that they have it?

$P(+)=0.01\times0.95+0.99\times0.04=0.0095+0.0396=0.0491$

$$P(\text{has it}\mid+)=\frac{0.0095}{0.0491}=0.193$$

It's less than 20%, because so many more people don't have it.
:::

## Testing independence
>> If knowing that $B$ happened doesn't change the chance of $A$, they're independent.
<< indep, given
$A$ and $B$ are independent if $P(A\mid B)=P(A)$. It's the same test as $P(A\cap B)=P(A)P(B)$.

## Assumptions in a model
>> A model says "assume the dice is fair". Ask whether that's really true, and what would change if it weren't.
<< prob
Common assumptions are that outcomes are equally likely, or that events are independent. To criticise one, say why it might not be true **in this situation**, and what effect that would have.

=== cards
$P(A\mid B)$ :: $\dfrac{P(A\cap B)}{P(B)}$
What does $P(A\mid B)$ mean? :: The probability of $A$ given that $B$ has happened
$P(A\cap B)$ using a conditional probability :: $P(B)\times P(A\mid B)$
Independence test with a conditional probability :: $P(A\mid B)=P(A)$
Which event goes on the bottom of the formula? :: The one you're told has happened
Is $P(A\mid B)$ the same as $P(B\mid A)$? :: Not usually
$P(A\mid B)+P(A'\mid B)$ :: 1

=== questions
? $P(A\cap B)=0.12$ and $P(B)=0.4$. What is $P(A\mid B)$?
* 0.3
- 0.048
- 0.52
- 0.28
! $\frac{0.12}{0.4}$
> The known event goes on the bottom.

? $P(A)=0.7$ and $P(A\mid B)=0.7$. What does this tell you?
* $A$ and $B$ are independent
- $A$ and $B$ are mutually exclusive
- $P(B)=0.7$
- $A$ always happens when $B$ does
! Knowing $B$ doesn't change the probability of $A$.
> Did knowing $B$ make a difference?

? $A$ and $B$ are mutually exclusive, and both are possible. What is $P(A\mid B)$?
* 0
- 1
- $P(A)$
- $P(A)P(B)$
! If $B$ has happened, $A$ can't.
> Can both happen?

#? [2] $P(B)=0.65$ and $P(A\mid B)=0.4$. Find $P(A\cap B)$.
= 0.26 ;; .65*.4
! $0.65\times0.4$
> Rearrange the formula.

#? [4] $P(A)=0.5$, $P(B)=0.6$ and $P(A\cup B)=0.85$. Find $P(A\mid B')$ to 3 significant figures.
= 0.625 ;; .25/.4
! $P(A\cap B)=0.25$, so $P(A\cap B')=0.5-0.25=0.25$
! $\frac{0.25}{0.4}=0.625$
> Draw the Venn diagram. What fraction of "not $B$" is in $A$?

#? [4] Machine X makes 60% of parts and 2% of its parts are faulty. Machine Y makes the rest and 5% are faulty. A part is faulty. Find the probability that it came from Y, to 3 significant figures.
= 0.625 ;; .02/.032
! $0.6\times0.02=0.012$ and $0.4\times0.05=0.02$
! $\frac{0.02}{0.032}=0.625$
> Add up all the ways to be faulty.

#? [4] A box has 6 dark and 4 milk chocolates. Two are eaten at random. The second is dark. Find the probability that the first was also dark, as a fraction.
= 5/9 ;; (30/90)/(30/90+24/90)
! $\frac{30}{90}$ for dark then dark, and $\frac{24}{90}$ for milk then dark
! $\frac{30}{54}=\frac59$
> Which paths end in dark?

@? [5] $P(A)=0.35$, $P(B)=0.2$ and $P(A\mid B)=0.6$. Find $P(A\cap B)$, $P(A\cup B)$ and $P(B\mid A)$, and say if $A$ and $B$ are independent.
+ $P(A\cap B)=0.2\times0.6=0.12$
+ $P(A\cup B)=0.35+0.2-0.12=0.43$
+ $P(B\mid A)=\frac{0.12}{0.35}$
+ $=0.343$
+ $P(A\mid B)\ne P(A)$, so not independent
! Quote the two numbers that you compared.
> Start by rearranging the formula.

@? [5] 30% of emails are spam. A filter moves 92% of spam and 3% of real emails to junk. Find the probability that an email in junk is real, and comment on whether it's safe to delete junk without looking.
+ $0.3\times0.92=0.276$
+ $0.7\times0.03=0.021$
+ $P(\text{junk})=0.297$
+ $\frac{0.021}{0.297}=0.0707$
+ About 7% of junk is real, so you could lose something important
! Your comment should use your number.
> Draw the tree first.
