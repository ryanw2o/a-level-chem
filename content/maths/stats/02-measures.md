---
id: data-measures
title: Averages, spread and data displays
short: Measures and displays
ref: S2.1, S2.3, S2.4
level: Year 1
needs: gcse-data
blurb: Standard deviation, coding, interpolation, outliers, histograms and comparing data.
---
## Mean and standard deviation
>> The mean is the balance point. The standard deviation says how far values usually are from it. Two classes can both average 60, but one has everyone near 60 and the other has scores all over the place.
<< mean, sd
$$\bar x=\frac{\sum x}{n}\qquad\sigma=\sqrt{\frac{\sum x^2}{n}-\bar x^2}$$

Say it as "the mean of the squares minus the square of the mean". For a frequency table, use $\sum fx$, $\sum fx^2$ and $\sum f$. **Variance** is $\sigma^2$.

[[fig:derive variance]]

::: worked From totals
$n=20$, $\sum x=340$, $\sum x^2=5920$.

$\bar x=17$ and $\sigma=\sqrt{296-289}=\sqrt7=2.65$
:::

::: tip Use your calculator
Put the data into statistics mode and read off $\bar x$ and $\sigma_x$. Your calculator also shows $s_x$, which divides by $n-1$. Edexcel accepts it, but be consistent.
:::

## Coding
>> If every number is awkward, change them all in the same way to make them easy. Adding 100 to everything moves the average but doesn't spread the numbers out. Doubling everything does both.
<< mean, rearrange
If $y=\frac{x-a}{b}$, then

$$\bar y=\frac{\bar x-a}{b}\qquad\sigma_y=\frac{\sigma_x}{b}$$

Adding or subtracting has **no effect** on the standard deviation.

## Estimating the median and quartiles
>> In a grouped table you don't know the actual values. So you pretend they're evenly spread across each group and work out how far into the group you need to go.
<< quart, proportion
The median is at $\frac n2$, $Q_1$ at $\frac n4$ and $Q_3$ at $\frac{3n}{4}$. For the 90th percentile use $\frac{90n}{100}$.

$$\text{value}=\text{start of group}+\frac{\text{how many into the group}}{\text{frequency of group}}\times\text{width}$$

::: worked Linear interpolation
There are 60 values. 22 are below 20, and the group $20\le t<30$ has 16. Estimate the median.

$\frac{60}{2}=30$, so you go $30-22=8$ into the group: $20+\frac{8}{16}\times10=25$.
:::

::: mistake Gaps between groups
If the groups are 10–14 and 15–19 for rounded data, the real boundaries are 9.5, 14.5 and 19.5.
:::

## Outliers and box plots
>> An outlier is a value that sits a long way from the rest. The question will give you a rule for how far is too far. Find the limits and see what's outside them.
<< quart
[[fig:boxplot]]

Common rules:

- more than $1.5\times\text{IQR}$ below $Q_1$ or above $Q_3$
- more than 2 or 3 standard deviations from the mean

On a box plot, mark an outlier with a cross and stop the whisker at the last value that isn't one, or at the limit itself. **Cleaning** data means removing values that are clearly wrong. Don't remove an outlier just because it's unusual.

## Histograms
>> In a histogram it's the area of a bar that counts, not its height. A wide bar would look too important if you used its height, so you share the frequency out along its width.
<< graph, proportion
[[fig:histogram]]

$$\text{frequency density}=\frac{\text{frequency}}{\text{class width}}$$

More generally, $\text{area}=k\times\text{frequency}$. If a question gives you a bar's size in centimetres, use it to find $k$ first.

## Comparing data
>> Say one thing about the average and one thing about the spread, and say what each means in real life.
<< mean, sd, quart
| Use | When |
|---|---|
| Mean and standard deviation | The data is roughly symmetrical |
| Median and IQR | There are outliers or the data is skewed |

Don't mix them. A good answer: "The median journey by train was shorter, so trains were usually quicker. The IQR was smaller too, so train times were more consistent."

=== cards
Formula for the standard deviation :: $\sqrt{\dfrac{\sum x^2}{n}-\bar x^2}$
Variance in words :: The mean of the squares minus the square of the mean
$y=\frac{x-a}{b}$. What is $\sigma_y$? :: $\dfrac{\sigma_x}{b}$
What does adding a constant do to the standard deviation? :: Nothing
Position of $Q_3$ in grouped data :: $\dfrac{3n}{4}$
Common rule for outliers with quartiles :: Below $Q_1-1.5\times\text{IQR}$ or above $Q_3+1.5\times\text{IQR}$
Frequency density :: Frequency ÷ class width
What does the area of a histogram bar represent? :: Frequency
Which average goes with the IQR? :: The median
Why use the median when there are outliers? :: Outliers don't affect it much
What does interpolation assume? :: Values are spread evenly across each group

=== questions
? Every value in a data set is multiplied by 3 and then 5 is added. The standard deviation was 4. What is it now?
* 12
- 17
- 4
- 9
! Only the multiplying changes it.
> Does adding 5 spread the data out?

? One value in a data set is far too big because of a typing error. Which measure changes least when you fix it?
* Median
- Mean
- Range
- Standard deviation
! The median only depends on the middle of the data.
> Which one ignores the extremes?

? A histogram bar for $10\le x<25$ has frequency density 1.6. What is its frequency?
* 24
- 16
- 40
- 9.4
! $15\times1.6=24$
> Frequency is the area.

#? [3] $n=50$, $\sum x=1250$ and $\sum x^2=33\,050$. Find the standard deviation.
= 6 ;; sqrt(33050/50-25**2)
! $\sqrt{661-625}=\sqrt{36}=6$
> Mean of the squares minus the square of the mean.

#? [3] Data is coded with $y=\frac{x-200}{5}$. $\bar y=4.6$ and $\sigma_y=1.2$. Find $\bar x$.
= 223 ;; 4.6*5+200
! $\bar x=5\times4.6+200=223$. The standard deviation of $x$ is 6.
> Rearrange the code to make $x$ the subject.

#? [3] There are 80 values. 26 are below 40, and the group $40\le x<55$ contains 30. Estimate the median by interpolation.
= 47 ;; 40+14/30*15
! $40-26=14$ into the group: $40+\frac{14}{30}\times15=47$
> The median is the 40th value.

#? [2] $Q_1=24$ and $Q_3=38$. Outliers are more than $1.5\times\text{IQR}$ above $Q_3$. What is the largest value that isn't an outlier?
= 59 ;; 38+21
! $\text{IQR}=14$, and $38+21=59$
> Find the IQR first.

#? [4] A bar for $5\le t<15$ on a histogram is 4 cm wide and 6 cm high and represents 48 people. The bar for $15\le t<20$ represents 30 people. How high is it, in cm?
= 7.5 cm ;; 15/2
! 24 cm² is 48 people, so 1 cm² is 2 people. 30 people need 15 cm².
! The width is 2 cm, so the height is 7.5 cm.
> How many people is 1 cm²? How wide is the second bar?

@? [4] Class A's test scores have median 61 and IQR 9. Class B's have median 54 and IQR 20. Compare the two classes.
+ Class A has the higher median
+ So Class A did better on average
+ Class A has the smaller IQR
+ So its scores were more consistent
! Each comparison needs a meaning in context.
> One point on average, one on spread, both explained.

@? [5] For 40 days, $\sum x=520$ and $\sum x^2=7400$. One value, 31, is thought to be an outlier. Outliers are more than 3 standard deviations from the mean. Decide if it's an outlier, and find the mean without it.
+ $\bar x=13$
+ $\sigma=\sqrt{185-169}=4$
+ $13+3\times4=25$
+ $31>25$, so it's an outlier
+ New mean $=\frac{520-31}{39}=12.5$
! Take one off $n$ as well.
> Find the mean and standard deviation first.
