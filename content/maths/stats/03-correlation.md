---
id: correlation-regression
title: Correlation and regression
short: Correlation
ref: S2.2, S2.5
level: Year 1
needs: gcse-data, gcse-graphs
blurb: Scatter diagrams, r, lines of best fit, and when a prediction can be trusted.
---
## Scatter diagrams and r
>> Plot pairs of values as dots. If they climb together, the correlation is positive. If one goes up as the other goes down, it's negative. $r$ is a score from $-1$ to 1 for how close the dots are to a straight line.
<< corr, graph
The **product moment correlation coefficient**, $r$, measures *linear* correlation.

| $r$ | Meaning |
|---|---|
| 1 | Perfect positive: all points on a line going up |
| 0 | No linear correlation |
| $-1$ | Perfect negative: all points on a line going down |

You find $r$ with a calculator, or it's given to you.

::: mistake Reading too much into r
$r=0$ doesn't mean there's no relationship. The points could make a perfect curve. And $r$ says nothing about how steep the line is.
:::

## Correlation and causation
>> Ice cream sales and sunburn go up together. Ice cream doesn't burn you. Hot weather causes both. Two things moving together doesn't prove that one causes the other.
<< corr
Correlation doesn't show causation. There might be a third variable affecting both, or it could be a coincidence.

## Regression lines
>> The regression line is the best straight line through the dots. The number in front of $x$ tells you how much $y$ changes when $x$ goes up by 1. The other number is what $y$ would be when $x$ is 0, which may not make sense in real life.
<< line, gradient
$y=a+bx$ is the line of $y$ on $x$. Use it to predict $y$ from $x$, **not** $x$ from $y$.

- $x$ is the **explanatory** (independent) variable.
- $y$ is the **response** (dependent) variable.

::: worked Interpreting a line
$c=12+0.35d$ gives the cost, £$c$, of a taxi ride of $d$ km.

$b=0.35$: each extra kilometre costs 35p more.

$a=12$: there's a charge of £12 before you go anywhere.
:::

**Interpolation** is predicting inside the range of the data. It's fairly reliable. **Extrapolation** is predicting outside it. It's unreliable, because the pattern might not carry on.

## Changing the variables
>> If the dots make a curve, take logs of one or both of the variables and they might fall on a straight line. Then you can use the line and undo the logs at the end.
<< log, line
- If $\log y$ against $x$ is a straight line, then $y=kb^x$.
- If $\log y$ against $\log x$ is a straight line, then $y=ax^n$.

::: worked Undoing a coding
$\log_{10}y=0.6+0.02x$

$y=10^{0.6+0.02x}=10^{0.6}\times(10^{0.02})^x=3.98\times1.047^x$
:::

=== cards
Range of values of $r$ :: $-1\le r\le1$
What does $r=-0.95$ tell you? :: Strong negative linear correlation
Why doesn't correlation prove causation? :: A third variable could affect both
What does $b$ mean in $y=a+bx$? :: How much $y$ changes when $x$ goes up by 1
What does $a$ mean in $y=a+bx$? :: The value of $y$ when $x=0$
Interpolation :: Predicting inside the range of the data
Extrapolation :: Predicting outside the range of the data
The regression line of $y$ on $x$ is used to predict... :: $y$ from $x$
$\log y$ against $x$ is a straight line. What is the model? :: $y=kb^x$
Another name for the explanatory variable :: Independent variable

=== questions
? Which value of $r$ shows the strongest linear correlation?
* $-0.91$
- $0.85$
- $0.1$
- $-0.4$
! Strength is how far $r$ is from 0. The sign is the direction.
> Ignore the signs and compare the sizes.

? A line fitted to data for children aged 5 to 12 is used to predict the height of a 30-year-old. What's the main problem?
* It's extrapolation
- It's interpolation
- The correlation must be 0
- Height is not continuous
! 30 is far outside 5 to 12.
> Is 30 inside the range of the data?

? $r=0.92$ for the number of televisions and life expectancy in 40 countries. What's a sensible conclusion?
* They're correlated, but both could depend on wealth
- Buying a television makes you live longer
- Living longer makes people buy televisions
- There's no relationship
! Wealth is a third variable that could explain both.
> Does correlation prove a cause?

? $w=2.4+0.8t$ gives the mass, $w$ kg, of a puppy after $t$ weeks. What does 0.8 mean?
* The puppy gains about 0.8 kg each week
- The puppy weighed 0.8 kg at birth
- The puppy weighs 80% of its adult mass
- It takes 0.8 weeks to gain 1 kg
! It's the gradient: the change in $w$ for each week.
> What are the units of the gradient?

#? [2] $y=85-1.6x$. Predict $y$ when $x=20$.
= 53 ;; 85-32
! $85-32=53$
> Substitute.

#? [3] $\log_{10}y=1.2+0.05x$. Find $y$ when $x=10$, to 3 significant figures.
= 50.1 ;; 10**1.7
! $\log_{10}y=1.7$, so $y=10^{1.7}=50.1$
> Find $\log y$ first, then undo the log.

@? [4] For 12 days between 8 °C and 22 °C, a café finds that sales of hot drinks, $s$, are given by $s=310-9.5t$, where $t$ is the temperature in °C. Interpret 9.5, and comment on using the line for $t=15$ and for $t=35$.
+ For each 1 °C rise, about 9.5 fewer hot drinks are sold
+ 15 °C is inside the data range
+ So the prediction should be reasonably reliable
+ 35 °C is outside the range, so it's unreliable (the line even gives a negative number of drinks)
! $310-9.5\times35=-22.5$
> Compare each temperature with 8 to 22.

@? [3] $\log_{10}y=0.4+1.5\log_{10}x$. Show that $y=ax^n$ and give $a$ to 3 significant figures and $n$.
+ $\log_{10}y=\log_{10}10^{0.4}+\log_{10}x^{1.5}$
+ $y=10^{0.4}x^{1.5}$
+ $a=2.51$, $n=1.5$
! The gradient is the power.
> Use the laws of logs to make a single log.
