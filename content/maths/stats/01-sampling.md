---
id: sampling-data
title: Sampling and the large data set
short: Sampling and data
ref: S1
level: Year 1
needs: gcse-data
blurb: How to choose a sample, what can go wrong, and what to know about the weather data.
---
## Populations and samples
>> The population is everyone or everything you want to know about. Asking all of them is a census. It's usually too slow, so you ask some of them and hope they're typical. That's a sample.
<< prob
| | Census | Sample |
|---|---|---|
| Good | Completely accurate | Quick and cheap |
| Bad | Slow, expensive, and no use if testing destroys the item | Might not represent everyone |

- A **sampling unit** is one member of the population.
- A **sampling frame** is a list of all the sampling units.

Different samples from the same population can give different conclusions, and bigger samples are usually more reliable.

## Sampling methods
>> There are two families. In random methods everyone has a known chance of being picked, and you need a full list. In the other methods you take who you can get.
<< prob, proportion
| Method | How | Good | Bad |
|---|---|---|---|
| Simple random | Number everyone and use random numbers | No bias | Needs a sampling frame |
| Systematic | Random start, then every *k*th one | Quick | Biased if the list has a pattern |
| Stratified | Same proportion from each group, chosen at random | Reflects the population | Needs clear groups and a list |
| Quota | The interviewer fills a target for each group | No list needed | Not random, so may be biased |
| Opportunity | Whoever is there | Easy | Unlikely to be representative |

$$\text{number from a group}=\frac{\text{size of group}}{\text{size of population}}\times\text{sample size}$$

::: worked Describing a systematic sample
Choose 40 from a list of 600.

$k=\frac{600}{40}=15$. Pick a random number from 1 to 15 for the first person, then take every 15th person after that.
:::

::: mistake Leaving out the random part
For a stratified sample, say that you use a **simple random sample inside each group**. That's often its own mark.
:::

## The large data set
>> Paper 3 uses a big table of real weather data from the Met Office. You don't have to memorise numbers. You do need to know what was measured, where, and the oddities in it.
<< mean
**When:** May to October in 1987 and 2015.

**Where:** five UK stations (Camborne, Heathrow, Hurn, Leeming and Leuchars) and three abroad (Beijing, Jacksonville and Perth).

| Variable | Unit | Watch out for |
|---|---|---|
| Daily mean temperature | °C | |
| Daily total rainfall | mm | "tr" means a trace, less than 0.05 mm. Treat it as 0 |
| Daily total sunshine | hours | To the nearest 0.1 hour |
| Daily mean windspeed | knots | Also described with the Beaufort scale |
| Daily maximum gust | knots | |
| Daily maximum relative humidity | % | Above 95% goes with mist and fog |
| Daily mean cloud cover | oktas | Whole eighths of the sky, 0 to 8 |
| Daily mean visibility | decametres | |
| Daily mean pressure | hPa | |

Things that make good exam answers:

- Perth is in the southern hemisphere, so May to October includes its winter.
- Camborne, Hurn and Leuchars are near the coast. Leeming and Heathrow are inland.
- Leuchars and Leeming are the furthest north in the UK set.
- The stations abroad have fewer variables recorded.
- Some values are missing ("n/a"), so you have to **clean** the data before you use it.
- The data covers only half the year, so it can't tell you about winter in the UK.

=== cards
Population :: The whole set of things you're interested in
Census :: Measuring every member of the population
Sampling frame :: A list of all the sampling units
Which sampling methods are random? :: Simple random, systematic and stratified
Which sampling methods are not random? :: Quota and opportunity
How do you take a systematic sample? :: Pick a random start, then take every $k$th item
One advantage of stratified sampling :: It reflects the structure of the population
Months in the large data set :: May to October
Years in the large data set :: 1987 and 2015
UK stations in the large data set :: Camborne, Heathrow, Hurn, Leeming, Leuchars
Overseas stations in the large data set :: Beijing, Jacksonville, Perth
What does "tr" mean for rainfall? :: A trace: less than 0.05 mm
Unit of cloud cover :: Oktas (eighths of the sky)
Unit of windspeed in the large data set :: Knots

=== questions
? A shop interviews the first 30 customers through the door. What type of sampling is this?
* Opportunity
- Quota
- Systematic
- Simple random
! They take whoever is available.
> Did anyone choose at random or set targets?

? Why can't a factory use a census to test how long its batteries last?
* Testing would use up every battery
- It would be too accurate
- Batteries aren't a population
- There is no sampling frame
! The test destroys the item.
> What happens to a battery you've tested?

? A student works out the mean rainfall for Hurn in May 2015. What should they do with values recorded as "tr"?
* Treat them as 0
- Leave those days out
- Treat them as 1 mm
- Treat them as 0.5 mm
! A trace is less than 0.05 mm, which rounds to 0.0.
> How much rain is a trace?

? Which of these is a possible value for daily mean cloud cover in the large data set?
* 7
- 12
- 65
- 3.4
! It's a whole number of oktas from 0 to 8.
> The sky is split into eighths.

? Perth's temperatures in July are lower than in October. What's the best reason?
* Perth is in the southern hemisphere, so July is winter
- Perth is further north than the UK
- The data for Perth is missing
- Perth has more cloud in October
! The seasons are the other way round.
> Which half of the world is Perth in?

#? [2] A college has 420 students in Year 12 and 380 in Year 13. A stratified sample of 60 is taken. How many should come from Year 12, to the nearest whole number?
= 32 ;; Math.round(420/800*60)
! $\frac{420}{800}\times60=31.5$, which rounds to 32. Year 13 gives 28.5, so one of them has to be rounded the other way to keep the total at 60.
> What fraction are in Year 12?

@? [3] Describe how to take a systematic sample of 50 members from a gym with 1200 members.
+ Number the members from 1 to 1200 using the membership list
+ $1200\div50=24$, so choose a random number from 1 to 24 to start
+ Then take every 24th member
! Don't forget the random starting point.
> What is the gap between people?

@? [3] A manager wants the views of staff in three departments of different sizes. Explain how to take a stratified sample, and give one advantage over a quota sample.
+ Find what proportion of the staff is in each department and use it to set the number from each
+ Take a simple random sample from each department using a staff list
+ It's random, so there's less bias (or you can estimate the sampling error)
! Both methods use groups. The difference is how people are picked inside them.
> How are the people chosen inside each group?

@? [3] A student uses the large data set to say: "The UK is sunnier than it was in 1987, because Heathrow's mean daily sunshine was higher in 2015." Give three criticisms.
+ Heathrow is one place and may not represent the UK
+ It compares only two years, so it doesn't show a trend
+ The data only covers May to October, not the whole year
! Relate each point to what the data set does and doesn't contain.
> Think about where, when and how much data.
