---
id: exponentials-logs
title: Exponentials and logarithms
short: Exponentials and logs
ref: 6.1–6.7
level: Year 1
needs: gcse-number, gcse-ratio
blurb: Growth and decay, the number e, laws of logs, and turning curves into straight lines.
---
## What a logarithm is
>> A log answers the question "what power do I need?". $\log_{10}1000$ asks "10 to what power makes 1000?", and the answer is 3.
<< log, index
$$a^x=n\iff x=\log_an$$

- $\log_aa=1$ and $\log_a1=0$
- You can't take the log of 0 or of a negative number.

The graph of $y=a^x$ always passes through $(0,1)$ and stays above the x-axis. For $a>1$ it's growth, and for $0<a<1$ it's decay.

## Laws of logarithms
>> Logs are powers. When you multiply numbers their powers add, so the logs add. When you divide, the logs subtract.
<< log, index
$$\log x+\log y=\log(xy)\qquad \log x-\log y=\log\frac xy\qquad k\log x=\log(x^k)$$

::: worked Solving a log equation
Solve $\log_2(x+6)+\log_2x=4$.

$$\log_2\left[x(x+6)\right]=4\quad\Rightarrow\quad x(x+6)=2^4=16$$
$$x^2+6x-16=(x+8)(x-2)=0$$

$x=-8$ would need the log of a negative number, so $x=2$.
:::

::: mistake Log of a sum
$\log(x+y)$ is not $\log x+\log y$. There's no law for the log of a sum.
:::

To solve $a^x=b$, take logs of both sides: $x=\frac{\ln b}{\ln a}$.

[[fig:derive log-laws]]

## The number e
>> Most growth curves have a gradient that's some multiple of their height. $e^x$ is the special one where the gradient *is* the height. That makes it the natural choice for describing change.
<< e, ln, gradient
$e\approx2.718$. The gradient of $y=e^x$ at any point equals its $y$-value. For $y=e^{kx}$ the gradient is $ke^{kx}$.

$\ln x$ means $\log_ex$. It undoes $e^x$:

$$\ln(e^x)=x\qquad e^{\ln x}=x$$

[[fig:plot -3 5 -3 5 | f e^x | g ln(x) | d x | t 1.05 4.4 eˣ | t 4.4 1.05 ln x | alt Graphs of e to the x and ln x, which are reflections of each other in the line y = x]] The two graphs are reflections in $y=x$.

## Growth and decay models
>> If something grows by an amount proportional to how much there already is, it follows $Ae^{kt}$. $A$ is how much you start with. A positive $k$ means it grows and a negative $k$ means it shrinks.
<< e, ln, percent
::: worked Cooling
$T=20+60e^{-0.1t}$, where $T$ is the temperature in °C after $t$ minutes.

- At the start, $T=20+60=80$ °C.
- After a long time, $e^{-0.1t}\to0$, so $T\to20$ °C, the temperature of the room.
- $T=50$ when $e^{-0.1t}=0.5$, so $t=\frac{\ln0.5}{-0.1}=6.9$ minutes.
:::

A common limitation of $Ae^{kt}$ with $k>0$ is that it grows without limit. Real populations run out of space or food.

## Straight lines from logs
>> It's hard to tell if a curve is really $y=ax^n$ by looking. But if you take logs, that kind of curve turns into a straight line, and straight lines are easy to check.
<< log, line
| Model | Take logs | Plot | Gradient | Intercept |
|---|---|---|---|---|
| $y=ax^n$ | $\log y=n\log x+\log a$ | $\log y$ against $\log x$ | $n$ | $\log a$ |
| $y=kb^x$ | $\log y=x\log b+\log k$ | $\log y$ against $x$ | $\log b$ | $\log k$ |

=== cards
$\log_an=x$ in index form :: $a^x=n$
$\log x+\log y$ :: $\log(xy)$
$\log x-\log y$ :: $\log\dfrac xy$
$k\log x$ :: $\log(x^k)$
$\log_a1$ :: 0
$\ln(e^{3x})$ :: $3x$
Gradient of $y=e^{kx}$ :: $ke^{kx}$
Solve $a^x=b$ :: $x=\dfrac{\ln b}{\ln a}$
For $y=ax^n$, what do you plot to get a straight line? :: $\log y$ against $\log x$
For $y=kb^x$, what do you plot to get a straight line? :: $\log y$ against $x$
In $P=Ae^{kt}$, what is $A$? :: The value when $t=0$

=== questions
? What is $\log_3\frac19$?
* $-2$
- $\frac13$
- 2
- $-\frac12$
! $3^{-2}=\frac19$
> 3 to what power gives $\frac19$?

? Which is equal to $2\log x-\log3$?
* $\log\frac{x^2}{3}$
- $\log\frac{2x}{3}$
- $\log(x^2-3)$
- $\frac{\log x^2}{\log3}$
! $2\log x=\log x^2$, then subtracting logs means dividing.
> Deal with the 2 first.

? $y=kb^x$. The graph of $\log_{10}y$ against $x$ has gradient 0.3. What is $b$?
* $10^{0.3}$
- 0.3
- $\log_{10}0.3$
- $e^{0.3}$
! The gradient is $\log_{10}b$, so $b=10^{0.3}\approx2.0$.
> The gradient is $\log_{10}b$.

? $N=500e^{-0.2t}$. What happens to $N$ as $t$ gets very large?
* It approaches 0
- It approaches 500
- It becomes negative
- It approaches $-0.2$
! $e^{-0.2t}$ gets closer to 0 but never reaches it.
> Try $t=100$.

#? [2] Solve $5^x=70$. Give your answer to 3 significant figures.
= 2.64 ;; ln(70)/ln(5)
! $x=\frac{\ln70}{\ln5}=2.64$
> Take logs of both sides.

#? [3] Solve $e^{2x-1}=9$. Give your answer to 3 significant figures.
= 1.60 ;; (ln(9)+1)/2
! $2x-1=\ln9$, so $x=\frac{1+\ln9}{2}=1.60$
> Take ln of both sides.

#? [4] Solve $\log_3(x+4)-\log_3(x-2)=2$. Give your answer as a fraction.
= 11/4 ;; R(x=>ln((x+4)/(x-2))/ln(3)-2,2.1,9)
! $\frac{x+4}{x-2}=9$
! $x+4=9x-18$, so $x=\frac{22}{8}=\frac{11}{4}$
> Combine the logs, then use $3^2=9$.

#? [4] Solve $e^{2x}-5e^x+6=0$. Give the larger solution to 3 significant figures.
= 1.10 ;; ln(3)
! Let $u=e^x$: $(u-2)(u-3)=0$
! $x=\ln2$ or $\ln3=1.10$
> $e^{2x}=(e^x)^2$

#? [3] A car costs £18 000 and is worth $18000e^{-0.15t}$ pounds after $t$ years. After how many years is it worth £9000? Give your answer to 3 significant figures.
= 4.62 years ;; ln(2)/.15
! $e^{-0.15t}=0.5$, so $t=\frac{\ln0.5}{-0.15}=4.62$
> Divide by 18 000 first.

#? [4] $y=ax^n$. The graph of $\log_{10}y$ against $\log_{10}x$ is a straight line through $(0,0.6)$ and $(2,3.6)$. Find $a$ to 3 significant figures.
= 3.98 ;; 10**.6
! The intercept is $\log_{10}a=0.6$, so $a=10^{0.6}=3.98$. The gradient gives $n=1.5$.
> The intercept is $\log_{10}a$.

@? [5] The number of bacteria is $N=Ae^{kt}$. There are 200 at $t=0$ and 1000 at $t=5$ hours. Find the values of $A$ and $k$, and give one limitation of the model.
+ $A=200$
+ $e^{5k}=5$
+ $k=\frac{\ln5}{5}$
+ $k=0.322$ (3 s.f.)
+ The model grows without limit, but the bacteria would run out of space or food
! Keep $\frac{\ln5}{5}$ for exact work.
> Use $t=0$ first.

@? [4] Given that $2\log_5(x+1)-\log_5x=1$, show that $x^2-3x+1=0$.
+ $\log_5(x+1)^2-\log_5x=1$
+ $\log_5\frac{(x+1)^2}{x}=1$
+ $\frac{(x+1)^2}{x}=5$
+ $x^2+2x+1=5x$, so $x^2-3x+1=0$
! Use one law on each line so that the examiner can follow it.
> Move the 2 inside the log first.
