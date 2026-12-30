---
id: gcse-data
title: Statistics and probability
short: GCSE statistics
ref: GCSE Higher
blurb: Averages, spread, histograms and tree diagrams.
leads: data-measures, probability
---
## Averages and spread
>> The mean shares everything out equally. The median is the person in the middle of the queue. One huge value drags the mean up but hardly moves the median.
<< mean, quart
- **Mean** = total ÷ number of values
- **Median** = middle value once they're in order
- **Interquartile range** = upper quartile − lower quartile. It measures the spread of the middle half.

For grouped data, use the midpoint of each class. The answer is an **estimate**, because you don't know the actual values.

## Histograms
>> In a histogram, the area of a bar is what counts, not its height. A wide bar has to be shorter to hold the same number.
<< rearrange
$$\text{frequency density}=\frac{\text{frequency}}{\text{class width}}$$

[[fig:histogram]] The bar from 15 to 20 has frequency $5\times4.4=22$.

## Probability
>> "And" along the branches of a tree means multiply. "Or" between different routes means add.
<< prob
[[fig:tree]] Multiply along the branches, and add the routes you want.

::: worked Without replacement
A bag has 5 red and 3 blue counters. Two are taken out. Find the chance of one of each colour.

$$\frac58\times\frac37+\frac38\times\frac57=\frac{30}{56}=\frac{15}{28}$$
:::

=== cards
Frequency density :: Frequency ÷ class width
What does the area of a histogram bar show? :: Frequency
Interquartile range :: Upper quartile − lower quartile
Why is a mean from grouped data only an estimate? :: You use midpoints, because you don't know the actual values
On a tree diagram, what do you do along the branches? :: Multiply
P(at least one) :: 1 − P(none)

=== questions
? A class is 20 to 35 and its frequency is 45. What is the frequency density?
* 3
- 45
- 1.3
- 675
! $45\div15=3$
> Divide by the class width.

? Which of these is least affected by one very large value?
* Median
- Mean
- Range
- Total
! The median only depends on the middle of the ordered list.
> Imagine changing the largest number to a million.

? A fair coin is thrown 3 times. What is the probability of at least one head?
* $\frac78$
- $\frac38$
- $\frac12$
- $\frac18$
! $1-\left(\frac12\right)^3=\frac78$
> Find the chance of no heads.

#? [2] Five numbers have a mean of 12. Four of them are 9, 10, 14 and 11. Find the fifth.
= 16 ;; 60-44
! The total is 60, and $60-44=16$.
> Find the total first.

#? [3] A bag has 4 red and 6 green sweets. Two are eaten. Find the probability that both are red, as a fraction.
= 2/15 ;; 4/10*3/9
! $\frac{4}{10}\times\frac39=\frac{12}{90}=\frac{2}{15}$
> There are only 9 left for the second one.

#? [3] The table shows 0–10: 6 people, 10–20: 9 people, 20–40: 5 people. Estimate the mean.
= 15.75 ;; (5*6+15*9+30*5)/20
! Midpoints are 5, 15 and 30.
! $\frac{30+135+150}{20}=15.75$
> Use midpoints.

#? [2] P(rain) is 0.3. If it rains, P(late) is 0.4. If it doesn't, P(late) is 0.1. Find P(late).
= 0.19 ;; .3*.4+.7*.1
! $0.3\times0.4+0.7\times0.1=0.19$
> There are two routes to being late.
