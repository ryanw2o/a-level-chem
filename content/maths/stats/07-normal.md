---
id: normal-distribution
title: The Normal distribution
short: Normal distribution
ref: S4.2, S4.3
level: Year 2
needs: gcse-data, gcse-graphs
blurb: The bell curve: finding probabilities, working backwards, and approximating a binomial.
---
## The shape of the curve
>> Heights of adults make a bell shape: lots near the middle, very few extremely short or tall. The Normal curve is a model for data like that. The area under it is the probability.
<< normal, sd
$X\sim N(\mu,\sigma^2)$ has mean $\mu$ and **variance** $\sigma^2$.

[[fig:plot -3.8 3.8 -0.05 0.46 | a -1 1 e^(-x^2/2)/sqrt(2pi) | f e^(-x^2/2)/sqrt(2pi) | v 0 | t 0 0.15 68% | t 2.2 0.3 area = probability | ax z ; no | alt A bell-shaped Normal curve with the middle 68 percent shaded, from one standard deviation below the mean to one above]]

- It's symmetrical about the mean, so mean = median = mode.
- About 68% of values are within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3.
- The **points of inflection** are at $\mu\pm\sigma$.
- It's for continuous data, so $P(X=a)=0$ and $<$ and $\le$ are the same.

::: mistake Variance or standard deviation?
$N(50,16)$ has standard deviation 4. The calculator asks for $\sigma$, not $\sigma^2$.
:::

## Finding probabilities
>> Sketch the bell, mark the number, and shade what you want. Then use the calculator with a lower and an upper limit. If there's no limit on one side, use a huge number such as 9999.
<< normal
::: worked Three kinds
$X\sim N(50,16)$, so $\sigma=4$.

$P(X<53)=0.773$

$P(X>58)=0.0228$

$P(45<X<53)=0.668$
:::

## Working backwards
>> Sometimes you know the area and want the value. That's the inverse Normal. The calculator wants the area to the **left**, so take the area from 1 if you've been given the right-hand tail.
<< normal, inverse
::: worked The top 10%
$X\sim N(50,16)$. Find $k$ if $P(X>k)=0.1$.

The area to the left is 0.9, and the inverse Normal gives $k=55.1$.
:::

## Finding the mean or standard deviation
>> You can't type in a mean you don't know. So change to $z$, which counts how many standard deviations you are from the mean. It turns every Normal curve into the same one.
<< normal, simul, rearrange
$$Z=\frac{X-\mu}{\sigma}\qquad Z\sim N(0,1)$$

::: worked Unknown standard deviation
$X\sim N(30,\sigma^2)$ and $P(X<24)=0.15$.

The inverse Normal with $\mu=0$, $\sigma=1$ gives $z=-1.0364$.

$$\frac{24-30}{\sigma}=-1.0364\quad\Rightarrow\quad\sigma=5.79$$
:::

If both are unknown, you'll get two facts, so you make two equations and solve them together.

## Approximating a binomial
>> A binomial with lots of trials makes a bar chart that looks like a bell. So you can use the bell instead. The bars are 1 wide, so you go half a unit either side of each whole number.
<< binom, normal
If $n$ is large and $p$ is close to 0.5, then $B(n,p)$ is approximately $N\big(np,\,np(1-p)\big)$.

Use a **continuity correction**, because you're changing from whole numbers to a continuous curve:

| Binomial | Normal |
|---|---|
| $P(X\le20)$ | $P(Y<20.5)$ |
| $P(X<20)$ | $P(Y<19.5)$ |
| $P(X\ge20)$ | $P(Y>19.5)$ |
| $P(X=20)$ | $P(19.5<Y<20.5)$ |

## Choosing a model
>> Count successes in a set number of tries: binomial. Measure something that clusters in the middle: Normal.
<< binom, normal
- **Binomial:** discrete, fixed $n$, constant $p$, independent.
- **Normal:** continuous, symmetrical, bell-shaped, with few values far from the mean.

A Normal model may be poor if the data is skewed, or if it gives a sensible chance to impossible values such as negative times.

=== cards
What does the 9 mean in $N(20,9)$? :: The variance, so the standard deviation is 3
How much of a Normal distribution is within 1 standard deviation of the mean? :: About 68%
How much is within 2 standard deviations? :: About 95%
Where are the points of inflection? :: At $\mu\pm\sigma$
$Z$ in terms of $X$ :: $\dfrac{X-\mu}{\sigma}$
$P(X=5)$ for a Normal distribution :: 0
When can you use a Normal approximation to a binomial? :: When $n$ is large and $p$ is close to 0.5
Normal approximation to $B(n,p)$ :: $N\big(np,np(1-p)\big)$
Continuity correction for $P(X\ge12)$ :: $P(Y>11.5)$
Continuity correction for $P(X<12)$ :: $P(Y<11.5)$
What area does an inverse Normal need? :: The area to the left

=== questions
? $X\sim N(100,225)$. Between which values do about 95% of values lie?
* 70 and 130
- 85 and 115
- 55 and 145
- $-350$ and 550
! $\sigma=15$, and $100\pm2\times15$
> Find $\sigma$ first.

? $X\sim N(\mu,\sigma^2)$ and $P(X<\mu+3)=0.8$. What is $P(X<\mu-3)$?
* 0.2
- 0.8
- 0.6
- 0.3
! By symmetry it's the same as the right-hand tail, $1-0.8$.
> Sketch it and use symmetry.

? Which is the best reason *not* to use a Normal model for the number of siblings a student has?
* It's discrete with only a few small values
- There are too many students
- It has a mean
- It can't be 0
! It's also likely to be skewed.
> Is it continuous? Is it symmetrical?

#? [2] $X\sim N(65,64)$. Find $P(X>75)$ to 3 significant figures.
= 0.106 ;; 1-Phi(10/8)
! $\sigma=8$
> Take the square root of 64.

#? [3] $X\sim N(12,2.5^2)$. Find $P(9<X<14)$ to 3 significant figures.
= 0.673 ;; Phi(2/2.5)-Phi(-3/2.5)
! Lower limit 9, upper limit 14.
> Use Normal CD.

#? [3] The masses of apples are $N(150,400)$ grams. The heaviest 5% are sold separately. Find the least mass of these apples, to the nearest gram.
= 183 g ;; 150+20*Zinv(.95)
! The area to the left is 0.95. $k=182.9$
> What area is to the left?

#? [4] $X\sim N(\mu,36)$ and $P(X>50)=0.2$. Find $\mu$ to 3 significant figures.
= 45.0 ;; 50-6*Zinv(.8)
! $\frac{50-\mu}{6}=0.8416$
> Find $z$ for an area of 0.8 to the left.

#? [4] $X\sim B(200,0.45)$. Use a Normal approximation to find $P(X\ge100)$, to 3 significant figures.
= 0.0885 ;; 1-Phi((99.5-90)/sqrt(49.5))
! $\mu=90$, $\sigma^2=49.5$, and $P(Y>99.5)$
> "At least 100" starts at 99.5.

@? [6] $X\sim N(\mu,\sigma^2)$, $P(X<20)=0.1$ and $P(X>35)=0.25$. Find $\mu$ and $\sigma$.
+ $z=-1.2816$ for the first
+ $z=0.6745$ for the second
+ $20-\mu=-1.2816\sigma$
+ $35-\mu=0.6745\sigma$
+ Subtracts: $15=1.9561\sigma$, so $\sigma=7.67$
+ $\mu=29.8$
! Use at least 4 decimal places for $z$.
> Make two equations with $z$-values.

@? [6] Bags of flour have masses $N(1.51,0.01^2)$ kg. A bag is underweight if it's below 1.5 kg. Find the probability that a bag is underweight, and the probability that at most 1 of 10 bags is underweight. The machine is reset so that only 2% are underweight, with the same standard deviation. Find the new mean.
+ $P(X<1.5)=0.1587$
+ $Y\sim B(10,0.1587)$
+ $P(Y\le1)=0.513$
+ $z=-2.0537$
+ $\frac{1.5-\mu}{0.01}=-2.0537$
+ $\mu=1.521$ kg
! A Normal probability often becomes the $p$ of a binomial.
> The second part counts bags.
