---
id: hypothesis-tests
title: Hypothesis testing
short: Hypothesis tests
ref: S5
level: Year 2
needs: gcse-data
blurb: Deciding whether a result is surprising enough to change your mind, for proportions, correlation and means.
---
## How a test works
>> It's like a trial. You start by assuming nothing has changed ("innocent"). Then you ask how surprising the evidence would be if that were true. If it's too surprising, you stop believing it.
<< hyp, siglev, prob
- **Null hypothesis**, $H_0$: what you assume is true, always with $=$.
- **Alternative hypothesis**, $H_1$: what you suspect, with $<$, $>$ or $\ne$.
- **Significance level:** how unlikely the result must be for you to reject $H_0$. It's also the probability of rejecting $H_0$ when it's actually true.
- **Critical region:** the values that make you reject $H_0$.

$<$ or $>$ is a **one-tailed** test. $\ne$ is **two-tailed**, and you share the significance level, half in each tail.

::: tip Writing the conclusion
Two sentences. First: "There is sufficient (or insufficient) evidence to reject $H_0$." Then say it in context, without being too certain: "There is evidence that the proportion has increased."
:::

::: mistake Proving it
A test never proves anything. If you don't reject $H_0$, you haven't shown that it's true. You just don't have enough evidence against it.
:::

## Testing a proportion
>> Someone says a coin is fair. You toss it 20 times and get 15 heads. How likely is 15 **or more** if it really is fair? You add the more extreme results too, because you'd have been just as suspicious of them.
<< hyp, binom, siglev
::: worked One-tailed test
A drug works for 60% of people. A new version works for 23 out of 30. Test at the 5% level if it's better.

$X\sim B(30,p)$. $H_0:p=0.6$, $H_1:p>0.6$

$P(X\ge23)=1-P(X\le22)=0.0435$

$0.0435<0.05$, so reject $H_0$. There is evidence that the new version works for more people.
:::

**Finding a critical region:** look for the first value where the tail drops below the significance level. For $B(30,0.6)$ at 5%, $P(X\ge22)=0.094$ and $P(X\ge23)=0.0435$, so the region is $X\ge23$.

The **actual significance level** is the real probability of the critical region, here 4.35%. It's not exactly 5% because $X$ is a whole number.

## Testing a correlation
>> A few dots can look like they're in a line by luck. The table of critical values tells you how strong $r$ has to be before you should believe it's real. The more dots you have, the weaker it can be.
<< corr, hyp, siglev
$r$ is for your sample. $\rho$ (rho) is for the whole population.

$H_0:\rho=0$ and $H_1:\rho>0$, $\rho<0$ or $\rho\ne0$

Compare $r$ with the critical value in the booklet for your sample size and significance level. If $r$ is further from 0, reject $H_0$.

::: worked Using a critical value
$r=0.62$ for 10 pairs of values. The critical value for a one-tailed 5% test is 0.5494.

$0.62>0.5494$, so reject $H_0$. There is evidence of a positive correlation.
:::

## Testing a mean
>> One person can be unusually tall. The **average** of 50 people is much less likely to be unusual, because tall and short people cancel out. So averages have a narrower bell curve, and you must use that one.
<< normal, mean, hyp, sd
If $X\sim N(\mu,\sigma^2)$, then the mean of a sample of size $n$ has

$$\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right)$$

::: worked Two-tailed test
Bottles should contain 500 ml, with $\sigma=6$. A sample of 36 has mean 498.2. Test at the 5% level if the mean has changed.

$H_0:\mu=500$, $H_1:\mu\ne500$

$\bar X\sim N\left(500,\frac{36}{36}\right)$, so its standard deviation is 1.

$P(\bar X\le498.2)=0.0359$

$0.0359>0.025$, so don't reject $H_0$. There isn't enough evidence that the mean has changed.
:::

=== cards
Null hypothesis :: What you assume to be true, written with $=$
Which letter do you use in hypotheses about correlation? :: $\rho$
Two-tailed test at 5%. How much is in each tail? :: 2.5%
Critical region :: The values that lead you to reject $H_0$
What is the significance level? :: The probability of rejecting $H_0$ when it's true
Distribution of the sample mean :: $\bar X\sim N\left(\mu,\dfrac{\sigma^2}{n}\right)$
When do you reject $H_0$? :: When the probability is less than the significance level
Why is the actual significance level often below 5% for a binomial? :: $X$ only takes whole numbers
$H_0$ for a correlation test :: $\rho=0$
When do you find $P(X\ge x)$ and not $P(X=x)$? :: Always in a test. You include the more extreme results
What should a conclusion contain? :: Whether you reject $H_0$, and what that means in context

=== questions
? A gardener thinks that fewer than 80% of a type of seed will grow. What are the hypotheses?
* $H_0:p=0.8$, $H_1:p<0.8$
- $H_0:p<0.8$, $H_1:p=0.8$
- $H_0:p=0.8$, $H_1:p\ne0.8$
- $H_0:p=0.8$, $H_1:p>0.8$
! $H_0$ always has an equals sign.
> "Fewer than" goes in $H_1$.

? The result of a one-tailed 5% test has probability 0.07. What do you conclude?
* There isn't enough evidence to reject $H_0$
- $H_0$ is proved true
- Reject $H_0$
- $H_1$ is proved false
! $0.07>0.05$. That doesn't prove $H_0$.
> Is it surprising enough?

? $X\sim N(40,25)$. What is the distribution of the mean of 100 values?
* $N(40,0.25)$
- $N(40,25)$
- $N(0.4,0.25)$
- $N(40,2.5)$
! $\frac{25}{100}=0.25$
> Divide the variance by $n$.

? For 15 pairs of values, $r=-0.48$. The critical value for a one-tailed 5% test is 0.4409. $H_1$ is $\rho<0$. What do you conclude?
* Reject $H_0$: there is evidence of negative correlation
- Don't reject $H_0$, because $-0.48<0.4409$
- Reject $H_0$: there is evidence of positive correlation
- The test can't be done with a negative $r$
! Compare with $-0.4409$. $r$ is further from 0.
> The critical value is negative for this test.

#? [3] $X\sim B(20,p)$ is used to test $H_0:p=0.3$ against $H_1:p>0.3$. The observed value is 10. Find the probability to compare with the significance level, to 3 significant figures.
= 0.0480 ;; 1-binc(20,.3,9)
! $P(X\ge10)=1-P(X\le9)=0.0480$
> Include everything as extreme or more.

#? [4] $X\sim B(25,0.4)$ under $H_0$. For a one-tailed 5% test against $H_1:p<0.4$, find the largest value in the critical region.
= 5 ;; (()=>{let k=0;while(binc(25,.4,k)<.05)k++;return k-1})()
! $P(X\le5)=0.0294$ and $P(X\le6)=0.0736$
> Find where the lower tail goes above 5%.

#? [4] $X\sim N(\mu,81)$. A sample of 25 has mean 53.4. For $H_0:\mu=50$ and $H_1:\mu>50$, find $P(\bar X\ge53.4)$ to 3 significant figures.
= 0.0295 ;; 1-Phi(3.4/1.8)
! The standard deviation of $\bar X$ is $\frac95=1.8$.
> Use $\frac{\sigma}{\sqrt n}$.

@? [6] In the past, 35% of customers bought a drink. After moving the display, 12 out of 20 customers buy one. Test at the 5% level whether the proportion has changed.
+ $H_0:p=0.35$, $H_1:p\ne0.35$
+ $X\sim B(20,0.35)$
+ $P(X\ge12)=1-P(X\le11)$
+ $=0.0196$
+ $0.0196<0.025$, so reject $H_0$
+ There is evidence that the proportion buying a drink has changed
! "Changed" means two-tailed, so compare with 2.5%.
> How many tails?

@? [6] The times to finish a puzzle are Normal with mean 24 minutes and standard deviation 5 minutes. After training, 40 people have a mean of 22.5 minutes. Test at the 2.5% level whether training has reduced the mean time.
+ $H_0:\mu=24$, $H_1:\mu<24$
+ $\bar X\sim N\left(24,\frac{25}{40}\right)$
+ $P(\bar X\le22.5)$
+ $=0.0289$
+ $0.0289>0.025$, so don't reject $H_0$
+ There isn't enough evidence that training has reduced the mean time
! State what you assumed: the standard deviation hasn't changed.
> Use the distribution of the mean.

@? [5] A two-tailed test at the 10% level uses $X\sim B(30,0.5)$. Find the critical region and the actual significance level.
+ Aims for less than 5% in each tail
+ $P(X\le10)=0.0494$
+ $P(X\ge20)=0.0494$
+ Critical region $X\le10$ or $X\ge20$
+ Actual significance level $=0.0988$, so 9.88%
! Add both tails.
> The distribution is symmetrical, so find one tail and use it twice.
